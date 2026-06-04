'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::collection.collection', ({ strapi }) => ({

  async find(ctx) {
    const userId = ctx.state.user.id;
    const collections = await strapi.db.query('api::collection.collection').findMany({
      where: { users_permissions_user: { id: userId } },
    });

    const seen = new Set();
    const unique = collections.filter(col => {
      if (seen.has(col.documentId)) return false;
      seen.add(col.documentId);
      return true;
    });

    return { data: unique, meta: { pagination: { total: unique.length } } };
  },

  async create(ctx) {
    const user = ctx.state.user;
    const result = await super.create(ctx);
    if (result?.data?.documentId) {
      await strapi.db.query('api::collection.collection').update({
        where: { documentId: result.data.documentId },
        data: { users_permissions_user: user.id },
      });
    }
    return result;
  },

  async delete(ctx) {
    const user = ctx.state.user;
    const full = await strapi.db.query('api::collection.collection').findOne({
      where: { documentId: ctx.params.id },
      populate: ['users_permissions_user'],
    });
    if (!full || !full.users_permissions_user || full.users_permissions_user.id !== user.id) {
      return ctx.forbidden("Action non autorisée");
    }
    return await super.delete(ctx);
  },

}));