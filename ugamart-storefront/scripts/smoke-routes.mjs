const baseUrl = process.env.BASE_URL || "http://localhost:8000"
const countryCode = process.env.COUNTRY_CODE || "ug"

const routes = [
  `/${countryCode}`,
  `/${countryCode}/store`,
  `/${countryCode}/contact`,
  `/${countryCode}/faq`,
  `/${countryCode}/shipping`,
  `/${countryCode}/returns`,
  `/${countryCode}/privacy-policy`,
  `/${countryCode}/terms-of-service`,
]

const pass = (msg) => console.log(`PASS  ${msg}`)
const fail = (msg) => console.error(`FAIL  ${msg}`)

async function checkRoute(path) {
  const url = `${baseUrl}${path}`

  try {
    const response = await fetch(url, {
      method: "GET",
      redirect: "manual",
      headers: {
        "user-agent": "electro-mart-smoke/1.0",
      },
    })

    if (response.status >= 400) {
      fail(`${path} -> ${response.status}`)
      return false
    }

    pass(`${path} -> ${response.status}`)
    return true
  } catch (error) {
    fail(`${path} -> ${error instanceof Error ? error.message : "request error"}`)
    return false
  }
}

async function main() {
  console.log(`Running smoke routes against ${baseUrl}`)
  console.log(`Country code: ${countryCode}`)

  const results = await Promise.all(routes.map((path) => checkRoute(path)))
  const failed = results.filter((ok) => !ok).length

  if (failed > 0) {
    console.error(`\n${failed} route checks failed.`)
    process.exit(1)
  }

  console.log("\nAll smoke route checks passed.")
}

main()
