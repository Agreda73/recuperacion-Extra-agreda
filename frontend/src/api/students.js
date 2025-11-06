const API_URL = 'https://api-generator.retool.com/Hvyys3/RecuperacionExtra-Agreda'

export async function fetchStudents() {
  const res = await fetch(API_URL)
  const data = await res.json()
  return Array.isArray(data) ? data.map(normalizeStudent) : []
}

export async function createStudent(student) {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  })
  const created = await res.json()
  return normalizeStudent(created)
}

export async function updateStudent(id, student) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  })
  const updated = await res.json()
  return normalizeStudent(updated)
}

export async function deleteStudent(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' })
}

function normalizeStudent(x) {
  return {
    id: x.id,
    carnet: String(x.carnet ?? '').replace(/\D/g, ''),
    nombre: x.nombre ?? '',
    apellido: x.apellido ?? '',
    grado: x.grado ?? '',
    activo: Boolean(x.activo),
  }
}


