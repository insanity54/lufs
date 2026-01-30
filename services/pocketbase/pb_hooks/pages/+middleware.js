/** @type {import('pocketpages').PageDataLoaderFunc} */


/**
 * 
 * This middleware populates pocketpages meta fields
 */

module.exports = function ({ meta, redirect, request, auth }, next) {
  meta('title', 'Confettihat')
  meta('description', 'Get LUFS-I from a livestream')
  meta('image', 'https://lufs.example.com/logo.png')
  meta('version', require(`../../package.json`)?.version)
  next()
}
