//
//  sandboxUITests.swift
//  sandboxUITests
//
//  Created by Mohd Izzat Ismail Hashim on 25/12/2026.
//

import XCTest

final class SandboxUITests: XCTestCase {
    @MainActor
    func testLaunch() {
        // UI tests must launch the application that they test.
        let app = XCUIApplication()
        app.launch()
    }
}
