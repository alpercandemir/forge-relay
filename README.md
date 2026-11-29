# Agentic Development Workflow

Jira, Linear veya kendi sisteminden gelen bir görevi draft PR, bağımsız doğrulama ve insan onayından geçirir. Java 21 ve Spring Boot ile yazılmış orkestratör hangi işin sırada olduğunu belirler. Implementer, evaluator ve CI ayrı iş kuyruklarından görev alır.

## Beş dakikada PAY-142

Java 21+, Maven 3.9+, Git ve Python 3.9+ gerekir. Aşağıdaki komut projeyi derler, geçici bir Git deposu ve H2 veritabanı oluşturur, Spring servisini başlatır ve iki commit’lik ödeme senaryosunu çalıştırır. GitHub, Jira, Linear veya model hesabı gerekmez.

```bash
python3 scripts/demo.py --provider jira
```

Linear için `--provider linear`, kendi olay formatın için `--provider custom` kullan. Demo aynı HTTP uçlarına imzalı webhook gönderir ve gerçek worker köprüsü üzerinden işleri alır.

```text
IMPLEMENTING             attempt=1  rev=0  ci=PENDING  evaluator=PENDING
  Evaluator observed two charges for one idempotency key.
CHANGES_REQUESTED        attempt=2  rev=1  ci=PASSED   evaluator=FAILED
VALIDATING               attempt=2  rev=2  ci=PENDING  evaluator=PENDING
READY_FOR_HUMAN_REVIEW   attempt=2  rev=2  ci=PASSED   evaluator=PASSED
DONE                     attempt=2  rev=2  ci=PASSED   evaluator=PASSED
```

İlk implementasyon, ödeme sonucunu önbelleğe alır. Art arda iki istek tek ödeme ürettiği için CI geçer. Evaluator iki isteği aynı anda gönderince ikisi de boş önbelleği görür ve ödeme sayısı ikiye çıkar. İkinci implementasyon, devam eden ödemeyi aynı anahtarı kullanan isteklerle paylaşır. Regresyon testi yeni commit’e eklenir. Eski evaluator sonucu tekrar gönderilse bile yeni commit iki kontrolü de bekler.

Git commit’leri, korumalı testler, HTTP çağrıları ve veritabanı geçişleri gerçektir. Tekrarlanabilirlik için implementer iki örnek kod sürümünü uygular, evaluator ayrı bir süreçte eşzamanlılık testi çalıştırır. Draft PR, review ve merge olayları örnek payload ile temsil edilir. Ödeme örneği tek işlemde başarılı ödemeleri kapsar.

## İş akışı

```mermaid
flowchart TD
    T[Jira / Linear / Custom] -->|Ready| I[Implementer]
    I -->|Draft PR veya yeni commit| V[Commit SHA]
    V --> C[Independent CI]
    V --> E[Temiz evaluator oturumu]
    C --> G{Aynı SHA için iki sonuç}
    E --> G
    G -->|İkisi de geçti| H[İnsan incelemesi]
    G -->|Bulgu var| B{Deneme hakkı var mı?}
    H -->|Değişiklik istendi| B
    B -->|Evet| I
    B -->|Hayır| X[İnsan müdahalesi]
    H -->|Onaylanan SHA merge edildi| D[Done]
```

- PostgreSQL görev durumunu, implementer oturum kimliğini, bulguları, teslim kimliklerini, iş kuyruğunu ve geçiş geçmişini saklar. Görev geçişi ve yeni işlerin kuyruğa alınması aynı transaction içindedir.
- Her yeni PR head’i önceki işleri ve insan onayını geçersiz kılar. CI ve evaluator sonuçları bir iş kimliğine ve 40 karakterlik commit SHA’sına bağlıdır. İki sonuç farklı sırada gelebilir.
- İlk implementasyon bir deneme sayılır. Başarısız bir tur veya insanın değişiklik talebi bir sonraki denemeyi başlatır. Bütçe bittiğinde ya da kuyruktaki/çalışan bir iş zaman aşımına uğradığında görev `HUMAN_INTERVENTION` durumuna geçer.
- Implementer düzeltme işinde önceki oturum kimliğini ve bulguları alır. Evaluator her turda gereksinimleri, PR/commit referansını ve bulguları alır. Oturum geçmişini saklamak ve güncel diff’i checkout etmek runner’ın sorumluluğudur.

## Görev kaynağını seçmek

| Kaynak | Webhook | Başlatma koşulu | Görev kimliği |
| --- | --- | --- | --- |
| Jira Cloud | `POST /hooks/jira` | Issue oluşturulur veya güncellenir, durum adı `JIRA_READY_STATE` ile eşleşir | `issue.key` |
| Linear | `POST /hooks/linear` | Issue create/update, `data.stateId` veya `data.state.name` değeri `LINEAR_READY_STATE` ile eşleşir | `data.id` |
| Özel sistem | `POST /hooks/custom` | `event` değeri `task.ready` olur | `key` |

Jira ve Linear aynı anda etkin olabilir. Kaynak adı kimliğin parçasıdır. Her kaynak için ilk uygun olay bir görev başlatır. Sonraki Ready bildirimleri aynı görev için ikinci bir çalışma oluşturmaz. Başlık ve açıklamanın o andaki kopyası kabul kriterleriyle birlikte korunur. Linear için takımının Ready durum UUID’sini kullanabilirsin.

Başka bir takip aracını bağlamak için aşağıdaki JSON’u imzalı olarak göndermek yeterlidir. Çekirdekte kod değişikliği gerekmez.

```json
{
  "event": "task.ready",
  "key": "PAY-142",
  "title": "Implement payment idempotency",
  "requirements": "Aynı anahtarla gelen eşzamanlı iki istek tek ödeme üretmeli."
}
```

Teslim ve imza başlıkları, PostgreSQL kurulumu ve Codex runner örnekleri entegrasyon rehberindedir. [Entegrasyon rehberi](docs/integrations.md)

## Doğrulama

```bash
mvn verify
python3 scripts/demo.py --provider linear
python3 scripts/demo.py --provider custom
```

Yerel testler H2 üzerinde çalışır. Reponun GitHub Actions iş akışı aynı entegrasyon testlerini PostgreSQL 17 üzerinde, üç demoyu da geçici H2 veritabanlarıyla çalıştırır. Korunan hedef projenin bağımsız CI işini ayrı bir runner üstlenir. [GitHub Actions iş akışı](.github/workflows/verify.yml)
