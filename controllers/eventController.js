import Event from "../models/Event.js"

export const createEvent = async (req, res) => {
  const { title, description, date, location } = req.body

  if (!title || !description || !date || !location) {
    return res.status(400).json({ message: "All fields required" })
  }

  const event = await Event.create({
    title,
    description,
    date,
    location,
    createdBy: req.user.id
  })

  res.status(201).json(event)
}

export const getAllEvents = async (req, res) => {
  const events = await Event.find().populate("createdBy", "name email")
  res.json(events)
}

export const getMyEvents = async (req, res) => {
  const events = await Event.find({ createdBy: req.user.id })
  res.json(events)
}

export const getEventById = async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) return res.status(404).json({ message: "Not found" })
  res.json(event)
}

export const updateEventStatus = async (req, res) => {
  const { status } = req.body

  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  )

  res.json(event)
}
