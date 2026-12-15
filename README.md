# Project Euler

[Project Euler](https://projecteuler.net) çözümleri. Dış bağımlılık yok, `npm install` gerekmez.

## Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run new 44` | `solutions/044.js` şablonunu oluşturur |
| `npm run solve 44` | Çözümü çalıştırır, süresini ve doğruluğunu gösterir |
| `npm test` | Tüm çözümleri ve kütüphaneyi test eder |

## Yapı

```
lib/          ortak kütüphane (#lib olarak import edilir)
solutions/    her soru için bir dosya, solve() export eder
data/         soruların girdi dosyaları
scripts/      solve ve new komutları
tests/        çözüm ve kütüphane testleri
answers.json  doğrulanmış cevaplar
```

## Kütüphaneyi genişletmek

```js
import { isPrime, readData } from "#lib";
```

1. Fonksiyonu `lib/` içinde konusuna uyan modüle ekle.
2. Yeni bir modül açtıysan `lib/index.js` içine export satırını ekle.
3. `tests/lib.test.js` içine testini yaz.

| Modül | İçerik |
| --- | --- |
| `primes` | `isPrime`, `primeFactors` |
| `divisors` | `countDivisors`, `sumProperDivisors` |
| `math` | `sum`, `product`, `gcd`, `lcm`, `modPow`, `isSquare` |
| `figurate` | `isTriangular`, `pentagonal`, `isPentagonal`, `hexagonal`, `isHexagonal` |
| `digits` | `digitsOf`, `digitSum`, `isPalindrome`, `isPandigital`, `areAnagrams` |
| `combinatorics` | `factorial`, `binomial`, `permutations` |
| `strings` | `alphabetValue` |
| `io` | `readData`, `readQuotedList` |
