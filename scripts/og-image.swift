// Renders public/og-image.jpg (1200×630), the link preview used by WhatsApp,
// iMessage, X, etc. Centered layout so the square crop some apps make
// (WhatsApp's small preview) still shows the icon and the name.
//
// Run from the repo root:  swift scripts/og-image.swift
import AppKit

let W = 1200, H = 630
let rep = NSBitmapImageRep(
  bitmapDataPlanes: nil, pixelsWide: W, pixelsHigh: H, bitsPerSample: 8, samplesPerPixel: 4,
  hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let canvas = NSRect(x: 0, y: 0, width: W, height: H)

// Background: Apple-style off-white with a soft orange glow (the icon color) behind the icon.
NSColor(srgbRed: 0.961, green: 0.961, blue: 0.969, alpha: 1).setFill()
canvas.fill()
NSGradient(colors: [
  NSColor(srgbRed: 1.0, green: 0.45, blue: 0.0, alpha: 0.14),
  NSColor(srgbRed: 1.0, green: 0.45, blue: 0.0, alpha: 0.0),
])!.draw(fromCenter: NSPoint(x: 600, y: 420), radius: 0, toCenter: NSPoint(x: 600, y: 420), radius: 420, options: [])

// App icon with the iOS squircle-ish corner and a soft shadow.
let iconSize: CGFloat = 200
let iconRect = NSRect(x: (CGFloat(W) - iconSize) / 2, y: 330, width: iconSize, height: iconSize)
let iconPath = NSBezierPath(roundedRect: iconRect, xRadius: iconSize * 0.225, yRadius: iconSize * 0.225)
NSGraphicsContext.saveGraphicsState()
let shadow = NSShadow()
shadow.shadowColor = NSColor.black.withAlphaComponent(0.18)
shadow.shadowBlurRadius = 36
shadow.shadowOffset = NSSize(width: 0, height: -14)
shadow.set()
NSColor.white.setFill()
iconPath.fill()
NSGraphicsContext.restoreGraphicsState()
NSGraphicsContext.saveGraphicsState()
iconPath.addClip()
NSImage(contentsOfFile: "public/app-icon.png")!.draw(in: iconRect)
NSGraphicsContext.restoreGraphicsState()

func drawCentered(_ text: String, y: CGFloat, size: CGFloat, weight: NSFont.Weight, color: NSColor, kern: CGFloat) {
  let attrs: [NSAttributedString.Key: Any] = [
    .font: NSFont.systemFont(ofSize: size, weight: weight),
    .foregroundColor: color,
    .kern: kern,
  ]
  let str = NSAttributedString(string: text, attributes: attrs)
  let s = str.size()
  str.draw(at: NSPoint(x: (CGFloat(W) - s.width) / 2, y: y))
}

let ink = NSColor(srgbRed: 0.114, green: 0.114, blue: 0.122, alpha: 1)
let gray = NSColor(srgbRed: 0.43, green: 0.43, blue: 0.45, alpha: 1)
drawCentered("Fachina", y: 210, size: 92, weight: .bold, color: ink, kern: -2.5)
drawCentered("Faxina na galeria com um swipe.", y: 148, size: 40, weight: .semibold, color: ink, kern: -0.6)
drawCentered("Tudo no seu iPhone. Sem conta, sem anúncios, sem rastreamento.", y: 92, size: 26, weight: .regular, color: gray, kern: -0.2)

NSGraphicsContext.current = nil
try! rep.representation(using: .jpeg, properties: [.compressionFactor: 0.86])!.write(to: URL(fileURLWithPath: "public/og-image.jpg"))
print("public/og-image.jpg written")
