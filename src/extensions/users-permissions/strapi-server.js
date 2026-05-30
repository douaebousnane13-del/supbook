module.exports = (plugin) => {
  const originalRegister = plugin.controllers.auth.register;
  const originalCallback = plugin.controllers.auth.callback;

  plugin.policies = {
    ...plugin.policies,
  };

  return plugin;
};