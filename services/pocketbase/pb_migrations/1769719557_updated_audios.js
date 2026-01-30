/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("pbc_3543894142")

  // add field
  collection.fields.addAt(2, new Field({
    "hidden": false,
    "id": "json3291445124",
    "maxSize": 0,
    "name": "report",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "json"
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3543894142")

  // remove field
  collection.fields.removeById("json3291445124")

  return app.save(collection)
})
