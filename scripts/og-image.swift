// Build the two social previews from the same art as the first HTML frame.
// Run from the site root with swift scripts/og-image.swift on macOS.
import AppKit

func render(_ english: Bool) throws {
    let rep = NSBitmapImageRep(
        bitmapDataPlanes: nil, pixelsWide: 1200, pixelsHigh: 630, bitsPerSample: 8,
        samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB,
        bytesPerRow: 0, bitsPerPixel: 0)!
    NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
    NSGraphicsContext.current?.imageInterpolation = .high
    let ink = NSColor(srgbRed: 0.11, green: 0.11, blue: 0.12, alpha: 1)
    let orange = NSColor(srgbRed: 1, green: 0.39, blue: 0.07, alpha: 1)
    let paper = NSColor(srgbRed: 1, green: 0.99, blue: 0.98, alpha: 1)
    NSGradient(starting: paper, ending: NSColor(srgbRed: 1, green: 0.88, blue: 0.74, alpha: 1))!
        .draw(in: NSRect(x: 0, y: 0, width: 1200, height: 630), angle: -16)

    func label(_ value: String, x: CGFloat = 68, y: CGFloat, size: CGFloat, weight: NSFont.Weight, color: NSColor) {
        let attributes: [NSAttributedString.Key: Any] = [
            .font: NSFont.systemFont(ofSize: size, weight: weight), .foregroundColor: color, .kern: -size * 0.026
        ]
        (value as NSString).draw(at: NSPoint(x: x, y: y), withAttributes: attributes)
    }

    func photo(_ file: String, x: CGFloat, y: CGFloat, width: CGFloat, angle: CGFloat) {
        NSGraphicsContext.saveGraphicsState()
        defer { NSGraphicsContext.restoreGraphicsState() }
        let pose = NSAffineTransform()
        pose.translateX(by: x, yBy: y)
        pose.rotate(byDegrees: angle)
        pose.concat()
        let frame = NSRect(x: -width / 2, y: -width * 0.625, width: width, height: width * 1.25)
        let shadow = NSShadow()
        shadow.shadowBlurRadius = 28
        shadow.shadowOffset = NSSize(width: 1, height: -12)
        shadow.shadowColor = NSColor.brown.withAlphaComponent(0.34)
        shadow.set()
        NSColor.white.setFill()
        NSBezierPath(roundedRect: frame.insetBy(dx: -7, dy: -7), xRadius: 34, yRadius: 34).fill()
        NSBezierPath(roundedRect: frame, xRadius: 28, yRadius: 28).addClip()
        NSImage(contentsOfFile: "public/story/" + file + ".webp")!.draw(in: frame)
    }

    let tile = NSRect(x: 68, y: 490, width: 56, height: 56)
    NSGraphicsContext.saveGraphicsState()
    NSBezierPath(roundedRect: tile, xRadius: 13, yRadius: 13).addClip()
    NSImage(contentsOfFile: "public/story/brand.webp")!.draw(in: tile)
    NSGraphicsContext.restoreGraphicsState()
    label("Fachina", x: 140, y: 494, size: 38, weight: .bold, color: ink)
    let headline: CGFloat = english ? 92 : 83
    label(english ? "Save space" : "Libere espaço", y: 325, size: headline, weight: .bold, color: ink)
    label(english ? "for free." : "de graça.", y: 228, size: 92, weight: .bold, color: orange)
    label(english ? "Review duplicates and similar photos" : "Revise duplicatas e fotos parecidas",
          y: 130, size: 32, weight: .medium, color: ink)
    label(english ? "without subscribing. Pro is optional." : "sem assinar. O Pro é opcional.",
          y: 89, size: 32, weight: .medium, color: ink)
    photo("sunset", x: 761, y: 374, width: 220, angle: 14)
    photo("beach", x: 1024, y: 289, width: 218, angle: -18)
    photo("dog", x: 893, y: 335, width: 298, angle: -7)
    NSImage(contentsOfFile: "public/story/broom.webp")!.draw(in: NSRect(x: 540, y: 3, width: 347, height: 347))
    label("❤️", x: 1050, y: 452, size: 70, weight: .medium, color: ink)
    label("✨", x: 754, y: 82, size: 54, weight: .medium, color: ink)
    NSGraphicsContext.current = nil
    let names = english ? ["og-en-v2.jpg", "og-en.jpg"] : ["og-image-v2.jpg", "og-image.jpg"]
    let jpeg = rep.representation(using: .jpeg, properties: [.compressionFactor: 0.9])!
    for name in names {
        try jpeg.write(to: URL(fileURLWithPath: "public/" + name))
    }
}

try render(false)
try render(true)
