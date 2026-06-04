'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::livre.livre', ({ strapi }) => ({

async find(ctx) {
  const userId = ctx.state.user.id;
  const livres = await strapi.db.query('api::livre.livre').findMany({
    where: { users_permissions_user: { id: userId } },
    populate: ['auteur', 'collections'],
  });

  const seen = new Set();
  const unique = livres.filter(livre => {
    if (seen.has(livre.documentId)) return false;
    seen.add(livre.documentId);
    return true;
  });

  return { data: unique, meta: { pagination: { total: unique.length } } };
},
  async create(ctx) {
    const user = ctx.state.user;
    const result = await super.create(ctx);
    if (result?.data?.documentId) {
      await strapi.db.query('api::livre.livre').update({
        where: { documentId: result.data.documentId },
        data: { users_permissions_user: user.id },
      });
    }
    return result;
  },

  async update(ctx) {
    const user = ctx.state.user;
    const full = await strapi.db.query('api::livre.livre').findOne({
      where: { documentId: ctx.params.id },
      populate: ['users_permissions_user'],
    });
    if (!full || !full.users_permissions_user || full.users_permissions_user.id !== user.id) {
      return ctx.forbidden("Action non autorisée");
    }
    return await super.update(ctx);
  },

  async delete(ctx) {
    const user = ctx.state.user;
    const full = await strapi.db.query('api::livre.livre').findOne({
      where: { documentId: ctx.params.id },
      populate: ['users_permissions_user'],
    });
    if (!full || !full.users_permissions_user || full.users_permissions_user.id !== user.id) {
      return ctx.forbidden("Action non autorisée");
    }
    return await super.delete(ctx);
  },

}));