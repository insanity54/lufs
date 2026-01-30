/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3543894142")

  // update collection data
  unmarshal({
    "name": "audios"
  }, collection)

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3543894142")

  // update collection data
  unmarshal({
    "name": "audio"
  }, collection)

  return app.save(collection)
})
