// 汉字 → 无声调拼音，一行进一行出。编译：swiftc -O tools/voice/pinyin.swift -o media/pinyin
import Foundation
while let l = readLine() {
  let latin = l.applyingTransform(.mandarinToLatin, reverse: false) ?? l
  print((latin.applyingTransform(.stripDiacritics, reverse: false) ?? latin).lowercased())
}
