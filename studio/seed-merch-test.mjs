// Skapar en testprodukt (utkast) i Sanity så att Vincent kan prova Merch-typen.
// Körs med: npx sanity exec seed-merch-test.mjs --with-user-token
import {getCliClient} from 'sanity/cli'
import {createReadStream} from 'node:fs'

const client = getCliClient({apiVersion: '2024-01-01'})

const asset = await client.assets.upload(
  'image',
  createReadStream('../public/merch/placeholder-tshirt.svg'),
  {filename: 'placeholder-tshirt.svg', contentType: 'image/svg+xml'},
)

const doc = await client.createOrReplace({
  _id: 'drafts.merch-test-tshirt',
  _type: 'merchProduct',
  title: 'T-shirt – Test',
  category: 'apparel',
  image: {_type: 'image', asset: {_type: 'reference', _ref: asset._id}},
  price: 299,
  description: 'Testprodukt – byt ut bild, namn och pris, eller ta bort mig.',
  bandcampUrl: 'https://bandcamp.com/',
  status: 'available',
  sortOrder: 1,
})

console.log('Skapade utkast:', doc._id, '(bild:', asset._id + ')')
