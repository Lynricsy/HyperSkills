import Dispatch
import Foundation
import Observation

public struct Thumbnailer: Sendable {
    // Decodes and resizes; 80-200 ms of CPU per image.
    public func render(_ data: Data, side: Int) async -> Data {
        resize(decode(data), to: side)
    }

    private func decode(_ data: Data) -> [UInt8] { [UInt8](data) }
    private func resize(_ pixels: [UInt8], to side: Int) -> Data { Data(pixels.prefix(side * side * 4)) }
}

public actor ThumbCache {
    private var tasks: [URL: Task<Data, Error>] = [:]

    public func data(for url: URL) async throws -> Data {
        if let running = tasks[url] { return try await running.value }
        let task = Task { try await URLSession.shared.data(from: url).0 }
        tasks[url] = task
        return try await task.value
    }
}

@MainActor
@Observable
final class UploadStatusModel {
    private(set) var pending = 0
    @ObservationIgnored private var poll: Task<Void, Never>?

    func start() {
        poll = Task {
            while !Task.isCancelled {
                self.pending = await fetchPendingCount()
                try? await Task.sleep(for: .seconds(5))
            }
        }
    }

    isolated deinit { poll?.cancel() }

    private func fetchPendingCount() async -> Int { 0 }
}

@MainActor
@Observable
final class SessionClock {
    private(set) var seconds = 0
    @ObservationIgnored private var timer: (any DispatchSourceTimer)?

    func start() {
        let timer = DispatchSource.makeTimerSource(queue: DispatchQueue(label: "session.clock"))
        timer.schedule(deadline: .now(), repeating: .seconds(1))
        timer.setEventHandler {
            self.seconds += 1
        }
        timer.resume()
        self.timer = timer
    }
}
