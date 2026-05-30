'use strict';

module.exports = (config, { strapi }) => {
  return async (ctx, next) => {
    if (ctx.state.user) {
      ctx.query.filters = {
        ...ctx.query.filters,
        user: ctx.state.user.id,
      };
    }
    await next();
  };
};