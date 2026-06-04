'use strict';

const { createCoreController } = require('@strapi/strapi').factories;

module.exports = createCoreController('api::auteur.auteur', ({ strapi }) => ({

  async find(ctx) {
    const userId = ctx.state.user.id;
    const auteurs = await strapi.db.query('api::auteur.auteur').findMany({
      where: { users_permissions_user: { id: userId } },
    });

    const seen = new Set();
    const unique = auteurs.filter(auteur => {
      if (seen.has(auteur.documentId)) return false;
      seen.add(auteur.documentId);
      return true;
    });

    return { data: unique, meta: { pagination: { total: unique.length } } };
  },

  async create(ctx) {
    const user = ctx.state.user;
    const result = await super.create(ctx);
    if (result?.data?.documentId) {
      await strapi.db.query('api::auteur.auteur').update({
        where: { documentId: result.data.documentId },
        data: { users_permissions_user: user.id },
      });
    }
    return result;
  },

  async delete(ctx) {
    const user = ctx.state.user;
    const full = await strapi.db.query('api::auteur.auteur').findOne({
      where: { documentId: ctx.params.id },
      populate: ['users_permissions_user'],
    });

    if (!full || !full.users_permissions_user || full.users_permissions_user.id !== user.id) {
      return ctx.forbidden("Action non autorisée");
    }

    await strapi.db.query('api::livre.livre').updateMany({
      where: { auteur: { id: full.id } },
      data: { auteur: null },
    });

    return await super.delete(ctx);
  },

}));
