import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { fetchStudents, createStudent, updateStudent, deleteStudent } from './api/students'
import SplashScreen from './screen/SplashScreen'
import Header from './screen/Header'
import Stats from './screen/Stats'
import StudentCard from './screen/StudentCard'
import AddStudentModal from './screen/AddStudentModal'
import StudentDetailModal from './screen/StudentDetailModal'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  const [students, setStudents] = useState([])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState({
    carnet: '',
    nombre: '',
    apellido: '',
    grado: '',
    activo: true,
  })
  const [errors, setErrors] = useState({})

  const [selected, setSelected] = useState(null) // detalle para card
  const [detail, setDetail] = useState(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    let current = 0
    const id = setInterval(() => {
      current = Math.min(100, current + Math.floor(Math.random() * 15) + 5)
      setProgress(current)
      if (current >= 100) {
        clearInterval(id)
        setTimeout(() => setIsLoading(false), 300)
      }
    }, 250)
    return () => clearInterval(id)
  }, [])

  // Cargar estudiantes de la API
  useEffect(() => {
    async function load() {
      try {
        const data = await fetchStudents()
        setStudents(data)
      } catch (e) {
        // opcional: manejo simple
        console.error('Error cargando estudiantes', e)
      }
    }
    load()
  }, [])

  const stats = useMemo(() => {
    const activos = students.filter(s => s.activo).length
    const inactivos = students.length - activos
    return { activos, inactivos, total: students.length }
  }, [students])

  const percentActive = useMemo(() => {
    if (!stats.total) return 0
    return Math.round((stats.activos / stats.total) * 100)
  }, [stats])

  const grados = useMemo(() => {
    const lista = [
      'Primer grado',
      'Segundo grado',
      'Tercer grado',
      'Cuarto grado',
      'Quinto grado',
      'Sexto grado',
      'Séptimo grado',
      'Octavo grado',
      'Noveno grado',
      'Primer año de bachiller',
      'Segundo año de bachiller',
      'Tercer año de bachiller',
    ]
    return lista
  }, [])

  function handleOpenModal() {
    setForm({ carnet: '', nombre: '', apellido: '', grado: '', activo: true })
    setErrors({})
    setIsModalOpen(true)
  }

  function handleChange(e) {
    const { name, value, type, checked } = e.target
    if (name === 'carnet') {
      const onlyDigits = value.replace(/\D/g, '')
      setForm(prev => ({ ...prev, [name]: onlyDigits }))
    } else if (type === 'checkbox') {
      setForm(prev => ({ ...prev, [name]: checked }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    ;(async () => {
      try {
        setIsSaving(true)
        const created = await createStudent({
          carnet: form.carnet,
          nombre: form.nombre,
          apellido: form.apellido,
          grado: form.grado,
          activo: !!form.activo,
        })
        setStudents(prev => [...prev, created])
        setIsModalOpen(false)
      } catch (e) {
        console.error('Error creando estudiante', e)
      } finally {
        setIsSaving(false)
      }
    })()
  }

  function openDetail(student) {
    setSelected(student)
    setDetail({ ...student })
  }

  function closeDetail() {
    setSelected(null)
    setDetail(null)
  }

  function handleDetailChange(e) {
    const { name, value, type, checked } = e.target
    if (name === 'carnet') {
      const onlyDigits = value.replace(/\D/g, '')
      setDetail(prev => ({ ...prev, [name]: onlyDigits }))
    } else if (type === 'checkbox') {
      setDetail(prev => ({ ...prev, [name]: checked }))
    } else {
      setDetail(prev => ({ ...prev, [name]: value }))
    }
  }

  async function updateSelected() {
    if (!detail?.id) return
    try {
      setIsSaving(true)
      const updated = await updateStudent(detail.id, {
        carnet: detail.carnet,
        nombre: detail.nombre,
        apellido: detail.apellido,
        grado: detail.grado,
        activo: !!detail.activo,
      })
      setStudents(prev => prev.map(s => s.id === detail.id ? updated : s))
      closeDetail()
    } catch (e) {
      console.error('Error actualizando estudiante', e)
    } finally {
      setIsSaving(false)
    }
  }

  async function deleteSelected() {
    if (!selected?.id) return
    try {
      setIsSaving(true)
      await deleteStudent(selected.id)
      setStudents(prev => prev.filter(s => s.id !== selected.id))
      closeDetail()
    } catch (e) {
      console.error('Error eliminando estudiante', e)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return <SplashScreen title="Escuelita de Marvel" progress={progress} />
  }

  return (
    <div className="app-wrapper">
      <Header onAdd={handleOpenModal} />

      <Stats stats={stats} percentActive={percentActive} />

      <section className="list-section">
        <h2>Listado</h2>
        <div className="card-grid">
          {students.map(s => (
            <StudentCard key={s.id ?? s.carnet} student={s} onClick={() => openDetail(s)} />
          ))}
        </div>
      </section>

      <AddStudentModal
        isOpen={isModalOpen}
        form={form}
        grados={grados}
        isSaving={isSaving}
        onChange={handleChange}
        onCancel={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />

      <StudentDetailModal
        selected={selected}
        detail={detail}
        grados={grados}
        isSaving={isSaving}
        onChange={handleDetailChange}
        onClose={closeDetail}
        onUpdate={updateSelected}
        onDelete={deleteSelected}
      />
    </div>
  )
}

export default App
