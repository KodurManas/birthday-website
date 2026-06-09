const sampleSegment = (points, lines, start, end, segments) => {
  const offset = points.length

  for (let step = 0; step <= segments; step += 1) {
    const t = step / segments
    points.push({
      x: start.x + (end.x - start.x) * t,
      y: start.y + (end.y - start.y) * t,
    })

    if (step > 0) {
      lines.push([offset + step - 1, offset + step])
    }
  }
}

export const getCakeShape = () => {
  const points = []
  const lines = []

  sampleSegment(points, lines, { x: 30, y: 72 }, { x: 70, y: 72 }, 12)
  sampleSegment(points, lines, { x: 30, y: 72 }, { x: 35, y: 58 }, 5)
  sampleSegment(points, lines, { x: 70, y: 72 }, { x: 65, y: 58 }, 5)
  sampleSegment(points, lines, { x: 35, y: 58 }, { x: 65, y: 58 }, 11)

  sampleSegment(points, lines, { x: 40, y: 58 }, { x: 40, y: 48 }, 4)
  sampleSegment(points, lines, { x: 60, y: 58 }, { x: 60, y: 48 }, 4)
  sampleSegment(points, lines, { x: 40, y: 48 }, { x: 60, y: 48 }, 9)

  sampleSegment(points, lines, { x: 50, y: 48 }, { x: 50, y: 36 }, 5)
  sampleSegment(points, lines, { x: 50, y: 36 }, { x: 50, y: 32 }, 2)

  return { points, lines }
}
