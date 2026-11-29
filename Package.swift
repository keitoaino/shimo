// swift-tools-version:5.9
import PackageDescription

let package = Package(
    name: "Shimo",
    platforms: [.iOS(.v17), .macOS(.v14), .watchOS(.v10)],
    products: [
        .library(name: "Shimo", targets: ["Shimo"]),
    ],
    targets: [
        .target(name: "Shimo", path: "Sources/Shimo"),
    ]
)
