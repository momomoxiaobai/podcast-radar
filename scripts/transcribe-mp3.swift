import Speech
import AVFoundation
import CoreMedia
import Foundation

@main
struct TranscribeMP3 {
    static func main() async {
        guard #available(macOS 26.0, *) else { fputs("Need macOS 26\n", stderr); exit(1) }
        guard CommandLine.arguments.count >= 3 else {
            fputs("Usage: transcribe-mp3 <input.mp3> <output.txt> [locale_id]\n", stderr)
            exit(1)
        }
        let inputPath = CommandLine.arguments[1]
        let outputPath = CommandLine.arguments[2]
        let localeId = CommandLine.arguments.count >= 4 ? CommandLine.arguments[3] : "en_US"
        let t0 = Date()
        do {
            let url = URL(fileURLWithPath: inputPath)
            let audioFile = try AVAudioFile(forReading: url)
            let locale = Locale(identifier: localeId)
            let transcriber = SpeechTranscriber(
                locale: locale,
                transcriptionOptions: [],
                reportingOptions: [],
                attributeOptions: [.audioTimeRange]
            )
            let analyzer = SpeechAnalyzer(modules: [transcriber])

            var lines: [String] = []
            let collector = Task {
                for try await result in transcriber.results {
                    if result.isFinal {
                        let text = String(result.text.characters).trimmingCharacters(in: .whitespacesAndNewlines)
                        if text.isEmpty { continue }
                        let startSec = Int(CMTimeGetSeconds(result.range.start))
                        let h = startSec / 3600
                        let m = (startSec % 3600) / 60
                        let s = startSec % 60
                        let ts = h > 0 ? String(format: "%d:%02d:%02d", h, m, s) : String(format: "%02d:%02d", m, s)
                        lines.append("[\(ts)] \(text)")
                    }
                }
            }

            if let lastSample = try await analyzer.analyzeSequence(from: audioFile) {
                try await analyzer.finalizeAndFinish(through: lastSample)
            } else {
                await analyzer.cancelAndFinishNow()
            }
            try await collector.value
            let joined = lines.joined(separator: "\n") + "\n"
            try joined.write(toFile: outputPath, atomically: true, encoding: .utf8)
            let elapsed = Date().timeIntervalSince(t0)
            print(String(format: "OK: %d lines, %d chars in %.1fs -> %@", lines.count, joined.count, elapsed, outputPath))
        } catch {
            fputs("ERR: \(error)\n", stderr)
            exit(1)
        }
    }
}
