/** @type {import('pocketpages').PageDataLoaderFunc} */
module.exports = function (api) {
  const channels = $app.findRecordsByFilter('channels', 
    'updated > 0',
    'updated',
    5, 0
  )

  return { channels }
}

