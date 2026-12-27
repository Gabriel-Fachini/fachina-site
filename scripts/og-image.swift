// Build the two social previews from the same art as the first HTML frame.
// Run from the site root with swift scripts/og-image.swift on macOS.
import AppKit

func render(_ english: Bool) throws {
    let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630, bitsPerSample: 8,
        samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
        bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    NSColor.black.setFill()
    NSRect(x: 0, y: 0, width: 1200, height: 630).fill()
    NSImage(contentsOfFile: "public/story/brush.webp")!.draw(in: NSRect(x: 599, y: 10, width: 607, height: 607))

    func label(_ value: String, x: CGFloat = 64, y: CGFloat, size: CGFloat, weight: NSFont.Weight, color: NSColor = .white) {
        let attributes: [NSAttributedString.Key: Any] = [
            .font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color, .kern: -size * 0.035
        ]
        (value as NSString).draw(at: NSPoint(x: x, y: y), withAttributes: attributes)
    }
    let tile = NSRect(x: 64, y: 476, width: 51, height: 51)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(roundedRect: tile, xRadius: 12, yRadius: 12).addClip()
    NSImage(contentsOfFile: "public/story/icon.webp")!.draw(in: tile)
    NSGraphicsContext.restoreGraphicsState()
    label("Fachina", x: 128, y: 482, size: 34, weight: .semibold)
    label(english ? "More space." : "Mais espaço.", y: 321, size: 73, weight: .bold)
    label(english ? "More memories." : "Mais memórias.", y: 246, size: 73, weight: .bold)
    label(english ? "Organize your iPhone photos" : "Organize a galeria do iPhone", y: 172, size: 32, weight: .medium)
    label(english ? "with a swipe." : "com um deslize.", y: 134, size: 32, weight: .medium)
    NSGraphicsContext.current = nil
    let name = english ? "og-en.jpg" : "og-image.jpg"
    let jpeg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!
    try jpeg.write(to: URL(fileURLWithPath: "public/" + name))
}

try render(false)
try render(true)
