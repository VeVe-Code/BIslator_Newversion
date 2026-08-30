require('dotenv').config()
const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')
const User = require('../model/User')

function mongoUrlFromServer() {
  const src = fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8')
  const m = src.match(/let mongoURL = "([^"]+)"/)
  if (!m) throw new Error('mongoURL not found in server.js')
  return m[1]
}

async function run() {
  await mongoose.connect(mongoUrlFromServer(), {
    tls: true,
    tlsAllowInvalidCertificates: true,
  })

  const oauthUsers = await User.find({
    $or: [
      { googleId: { $exists: true, $nin: [null, ''] } },
      { lineId: { $exists: true, $nin: [null, ''] } },
    ],
  }).sort({ _id: -1 })

  if (!oauthUsers.length) {
    console.log('No Google/LINE accounts found.')
    await mongoose.disconnect()
    process.exit(1)
  }

  const target = oauthUsers[0]
  target.role = 'owner'
  target.isVerified = true
  await target.save()

  console.log('Promoted latest OAuth account to owner.')
  console.log('provider:', target.googleId ? 'google' : 'line')
  console.log('oauth_accounts:', oauthUsers.length)
  await mongoose.disconnect()
}

run().catch(async (err) => {
  console.error(err.message || err)
  try {
    await mongoose.disconnect()
  } catch (_) {}
  process.exit(1)
})
