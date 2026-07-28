export async function submitNetlifyForm(formName, formData) {
  const body = new URLSearchParams()
  body.set('form-name', formName)

  for (const [key, value] of formData.entries()) {
    if (key !== 'form-name' && typeof value === 'string') {
      body.append(key, value)
    }
  }

  const response = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })

  if (!response.ok) {
    throw new Error(`Form submission failed with status ${response.status}`)
  }
}
