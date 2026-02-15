import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { Doc, Id } from "./_generated/dataModel";

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

async function getUserId(ctx: any) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) {
    throw new Error("Not authenticated");
  }
  return identity.subject;
}

// ============================================================================
// MUTATIONS
// ============================================================================

// Create a new content item
export const create = mutation({
  args: {
    sourceUrl: v.optional(v.string()),
    sourcePlatform: v.string(),
    contentType: v.string(),
    title: v.string(),
    description: v.optional(v.string()),
    rawContent: v.optional(v.string()),
    metadata: v.optional(v.any()),
    thumbnailUrl: v.optional(v.string()),
    faviconUrl: v.optional(v.string()),
    fileId: v.optional(v.id("_storage")),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const contentId = await ctx.db.insert("content_items", {
      userId,
      sourceUrl: args.sourceUrl,
      sourcePlatform: args.sourcePlatform,
      contentType: args.contentType,
      title: args.title,
      description: args.description,
      rawContent: args.rawContent,
      metadata: args.metadata,
      thumbnailUrl: args.thumbnailUrl,
      faviconUrl: args.faviconUrl,
      fileId: args.fileId,
      isArchived: false,
      isFavorite: false,
      createdAt: Date.now(),
    });

    return contentId;
  },
});

// Update a content item
export const update = mutation({
  args: {
    id: v.id("content_items"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    rawContent: v.optional(v.string()),
    metadata: v.optional(v.any()),
    thumbnailUrl: v.optional(v.string()),
    faviconUrl: v.optional(v.string()),
    isArchived: v.optional(v.boolean()),
    isFavorite: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const { id, ...updates } = args;

    const item = await ctx.db.get(id);
    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    // Remove undefined values
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([_, v]) => v !== undefined)
    );

    await ctx.db.patch(id, {
      ...cleanUpdates,
      updatedAt: Date.now(),
    });

    return id;
  },
});

// Delete a content item and all its associations
export const remove = mutation({
  args: { id: v.id("content_items") },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    // Delete associated tags
    const contentTags = await ctx.db
      .query("content_tags")
      .withIndex("by_content", (q) => q.eq("contentId", args.id))
      .collect();

    for (const ct of contentTags) {
      await ctx.db.delete(ct._id);
    }

    // Delete connections where this is source or target
    const sourceConnections = await ctx.db
      .query("connections")
      .withIndex("by_source", (q) => q.eq("sourceContentId", args.id))
      .collect();

    const targetConnections = await ctx.db
      .query("connections")
      .withIndex("by_target", (q) => q.eq("targetContentId", args.id))
      .collect();

    for (const conn of [...sourceConnections, ...targetConnections]) {
      await ctx.db.delete(conn._id);
    }

    // Delete from collections
    const collectionItems = await ctx.db
      .query("collection_items")
      .withIndex("by_content", (q) => q.eq("contentId", args.id))
      .collect();

    for (const ci of collectionItems) {
      await ctx.db.delete(ci._id);
    }

    // Delete the content item itself
    await ctx.db.delete(args.id);

    return args.id;
  },
});

// Archive/unarchive content
export const archive = mutation({
  args: {
    id: v.id("content_items"),
    archived: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    await ctx.db.patch(args.id, {
      isArchived: args.archived,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Toggle favorite status
export const toggleFavorite = mutation({
  args: { id: v.id("content_items") },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    await ctx.db.patch(args.id, {
      isFavorite: !item.isFavorite,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Store AI-generated embedding
export const storeEmbedding = mutation({
  args: {
    id: v.id("content_items"),
    embedding: v.array(v.float64()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    await ctx.db.patch(args.id, {
      embedding: args.embedding,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Store AI-generated summary and sentiment
export const storeAIAnalysis = mutation({
  args: {
    id: v.id("content_items"),
    aiSummary: v.optional(v.string()),
    sentiment: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      throw new Error("Content not found or access denied");
    }

    await ctx.db.patch(args.id, {
      aiSummary: args.aiSummary,
      sentiment: args.sentiment,
      updatedAt: Date.now(),
    });

    return args.id;
  },
});

// Bulk archive multiple items
export const bulkArchive = mutation({
  args: {
    ids: v.array(v.id("content_items")),
    archived: v.boolean(),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    for (const id of args.ids) {
      const item = await ctx.db.get(id);
      if (item && item.userId === userId) {
        await ctx.db.patch(id, {
          isArchived: args.archived,
          updatedAt: Date.now(),
        });
      }
    }

    return args.ids.length;
  },
});

// Bulk delete multiple items
export const bulkDelete = mutation({
  args: {
    ids: v.array(v.id("content_items")),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    let deletedCount = 0;

    for (const id of args.ids) {
      const item = await ctx.db.get(id);
      if (item && item.userId === userId) {
        // Delete associations (same as remove mutation)
        const contentTags = await ctx.db
          .query("content_tags")
          .withIndex("by_content", (q) => q.eq("contentId", id))
          .collect();

        for (const ct of contentTags) {
          await ctx.db.delete(ct._id);
        }

        const sourceConnections = await ctx.db
          .query("connections")
          .withIndex("by_source", (q) => q.eq("sourceContentId", id))
          .collect();

        const targetConnections = await ctx.db
          .query("connections")
          .withIndex("by_target", (q) => q.eq("targetContentId", id))
          .collect();

        for (const conn of [...sourceConnections, ...targetConnections]) {
          await ctx.db.delete(conn._id);
        }

        const collectionItems = await ctx.db
          .query("collection_items")
          .withIndex("by_content", (q) => q.eq("contentId", id))
          .collect();

        for (const ci of collectionItems) {
          await ctx.db.delete(ci._id);
        }

        await ctx.db.delete(id);
        deletedCount++;
      }
    }

    return deletedCount;
  },
});

// ============================================================================
// QUERIES
// ============================================================================

// Get a single content item by ID
export const get = query({
  args: { id: v.id("content_items") },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId) {
      return null;
    }

    return item;
  },
});

// List all content with filters
export const list = query({
  args: {
    platform: v.optional(v.string()),
    contentType: v.optional(v.string()),
    includeArchived: v.optional(v.boolean()),
    favoritesOnly: v.optional(v.boolean()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    let items = await ctx.db
      .query("content_items")
      .withIndex("by_user_created", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();

    // Apply filters
    items = items.filter((item) => {
      if (args.platform && item.sourcePlatform !== args.platform) return false;
      if (args.contentType && item.contentType !== args.contentType) return false;
      if (!args.includeArchived && item.isArchived) return false;
      if (args.favoritesOnly && !item.isFavorite) return false;
      return true;
    });

    // Apply limit
    if (args.limit) {
      items = items.slice(0, args.limit);
    }

    return items;
  },
});

// Get recent content
export const getRecent = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user_created", (q) => q.eq("userId", userId))
      .order("desc")
      .filter((q) => q.eq(q.field("isArchived"), false))
      .take(args.limit || 10);

    return items;
  },
});

// Get favorites
export const getFavorites = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user_favorite", (q) =>
        q.eq("userId", userId).eq("isFavorite", true)
      )
      .order("desc")
      .collect();

    return items;
  },
});

// Search content by text
export const search = query({
  args: {
    query: v.string(),
    platform: v.optional(v.string()),
    contentType: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const results = await ctx.db
      .query("content_items")
      .withSearchIndex("search_content", (q) => {
        let search = q.search("rawContent", args.query).eq("userId", userId);

        if (args.platform) {
          search = search.eq("sourcePlatform", args.platform);
        }

        if (args.contentType) {
          search = search.eq("contentType", args.contentType);
        }

        return search;
      })
      .take(50);

    return results;
  },
});

// Search by title
export const searchByTitle = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const results = await ctx.db
      .query("content_items")
      .withSearchIndex("search_title", (q) =>
        q.search("title", args.query).eq("userId", userId)
      )
      .take(50);

    return results;
  },
});

// Find similar content using vector search
export const findSimilar = query({
  args: {
    id: v.id("content_items"),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);
    const item = await ctx.db.get(args.id);

    if (!item || item.userId !== userId || !item.embedding) {
      return [];
    }

    const results = await ctx.db
      .query("content_items")
      .withIndex("by_embedding", (q) => q.eq("userId", userId))
      .collect();

    // Filter out the current item and items without embeddings
    const similar = results
      .filter((r) => r._id !== args.id && r.embedding)
      .slice(0, args.limit || 5);

    return similar;
  },
});

// Get content statistics for analytics
export const getStats = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    const platformCounts: Record<string, number> = {};
    const typeCounts: Record<string, number> = {};
    let archivedCount = 0;
    let favoriteCount = 0;

    for (const item of items) {
      platformCounts[item.sourcePlatform] =
        (platformCounts[item.sourcePlatform] || 0) + 1;
      typeCounts[item.contentType] = (typeCounts[item.contentType] || 0) + 1;

      if (item.isArchived) archivedCount++;
      if (item.isFavorite) favoriteCount++;
    }

    return {
      total: items.length,
      byPlatform: platformCounts,
      byType: typeCounts,
      archived: archivedCount,
      favorites: favoriteCount,
    };
  },
});

// Get content by platform
export const getByPlatform = query({
  args: {
    platform: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user_platform", (q) =>
        q.eq("userId", userId).eq("sourcePlatform", args.platform)
      )
      .order("desc")
      .filter((q) => q.eq(q.field("isArchived"), false))
      .take(args.limit || 20);

    return items;
  },
});

// Get content by type
export const getByType = query({
  args: {
    contentType: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user_type", (q) =>
        q.eq("userId", userId).eq("contentType", args.contentType)
      )
      .order("desc")
      .filter((q) => q.eq(q.field("isArchived"), false))
      .take(args.limit || 20);

    return items;
  },
});

// Get content count
export const getCount = query({
  args: {
    includeArchived: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getUserId(ctx);

    const items = await ctx.db
      .query("content_items")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    if (args.includeArchived) {
      return items.length;
    }

    return items.filter((item) => !item.isArchived).length;
  },
});
