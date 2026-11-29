# Entegrasyon rehberi

## Servisi PostgreSQL ile çalıştırmak

Java 21+, Maven 3.9+ ve Docker Compose gerekir. Her servis örneği bir hedef GitHub deposu, Jira tenant’ı ve Linear workspace’i için yapılandırılır. Aşağıdaki komutlar yerel deneme için rastgele kimlik bilgileri üretir. Mevcut bir kurulumu başlatırken aynı veritabanı parolasını ve webhook secret’larını tekrar yükle.

```bash
export DB_PASSWORD="$(openssl rand -hex 32)"
export JIRA_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export LINEAR_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export CUSTOM_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export GITHUB_WEBHOOK_SECRET="$(openssl rand -hex 32)"
export IMPLEMENTER_TOKEN="$(openssl rand -hex 32)"
export EVALUATOR_TOKEN="$(openssl rand -hex 32)"
export CI_TOKEN="$(openssl rand -hex 32)"
export READER_TOKEN="$(openssl rand -hex 32)"
export TARGET_REPOSITORY="your-org/payment-service"
export HUMAN_REVIEWERS="github-login-1,github-login-2"
docker compose up -d --wait db
mvn spring-boot:run
```

Linear’ın ürettiği signing secret’ı kullan. Jira Cloud ve GitHub webhook’larını oluştururken tanımladığın değerleri servise ver. Boş bırakılan secret yalnızca ilgili uç noktayı devre dışı bırakır. Servis varsayılan olarak `127.0.0.1:8080` üzerinde dinler. Harici webhook için TLS sunan bir giriş adresi ve gerekiyorsa `BIND_ADDRESS` ayarla.

| Ayar | Varsayılan | Etki |
| --- | --- | --- |
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | localhost:5432/workflows, workflows, boş | PostgreSQL bağlantısı |
| `TARGET_REPOSITORY`, `BASE_BRANCH` | example/payment-service, main | Kabul edilen PR deposu ve hedef dal |
| `JIRA_READY_STATE`, `LINEAR_READY_STATE` | Ready | Görevi başlatan durum |
| `MAX_ATTEMPTS` | 3 | İlk implementasyon dahil düzeltme bütçesi |
| `JOB_TIMEOUT_SECONDS` | 1800 | Kuyruk, çalışma ve PR bekleme aşamalarının süre sınırı |
| `HUMAN_REVIEWERS` | boş | Review verebilen GitHub kullanıcıları, virgülle ayrılır |
| `PORT`, `BIND_ADDRESS` | 8080, 127.0.0.1 | Dinleme adresi |

## Webhook sözleşmesi

Tüm sağlayıcılar için HMAC-SHA256, gelen HTTP gövdesinin ham baytları üzerinden hesaplanır. JSON içerik türünü kullan. Görev anahtarı 1–96 harf, rakam, alt çizgi veya tire içerebilir ve harf ya da rakamla başlamalıdır.

| Kaynak | İmza başlığı | Teslim kimliği | Abonelik |
| --- | --- | --- | --- |
| Jira Cloud | `X-Hub-Signature: sha256=<hex>` | `X-Atlassian-Webhook-Identifier` | Issue created, issue updated; proje filtresi uygulanabilir |
| Linear | `Linear-Signature: <hex>` | `Linear-Delivery` | Issues; milisaniye cinsinden imzalı `webhookTimestamp` için ±60 sn kabul edilir |
| Custom | `X-Workflow-Signature: sha256=<hex>` | `X-Delivery-Id` | `task.ready` |
| GitHub | `X-Hub-Signature-256: sha256=<hex>` | `X-GitHub-Delivery` | `pull_request`, `pull_request_review` olaylarını `/hooks/github` adresine gönder |

İmza ve teslim biçimleri sağlayıcıların belgelerinde tanımlıdır. [Jira webhooks](https://developer.atlassian.com/cloud/jira/platform/webhooks/) · [Linear webhooks](https://linear.app/developers/webhooks) · [GitHub imza doğrulama](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries) · [GitHub olayları](https://docs.github.com/en/webhooks/webhook-events-and-payloads)

Implementer aynı repo içinde `agent/<kaynak>/<görev>` dalından yapılandırılmış base’e draft PR açar. Yeni commit’ler aynı PR’a gider. GitHub’dan `opened` ve `synchronize` geldiğinde doğrulama işleri açılır. Sıra boşluğu varsa servis HTTP 409 döner. Eksik teslimi ve ardından reddedileni sırayla yeniden gönder. GitHub review bildiriminde onaycının izin listesinde bulunması, PR yazarından farklı bir kullanıcı olması ve güncel SHA’yı incelemesi gerekir. İnsan kontroller geçtikten sonra onay verir. Onaylı commit için `closed` ve `merged=true` geldiğinde çalışma tamamlanır. Onaysız merge veya kapatılan PR müdahale kuyruğuna gider.

Durum ve geçiş geçmişi sırayla döner.

```bash
curl -fsS -H "Authorization: Bearer $READER_TOKEN" \
  http://127.0.0.1:8080/runs/jira/PAY-142
```

## Kendi worker’ını takmak

`scripts/worker.py` çağrıldığında rolüne ait bir işi alır, operatörün kurduğu çalıştırılabilir adaptörü çağırır ve sonucu bildirir. Kuyruk boşsa başarıyla çıkar. Zamanlayıcıdan veya sürekli çalışan bir worker servisinden tekrar çağrılabilir. Yerel demodaki adaptör aynı sözleşmeyi uygular. [Çalışan adaptör örneği](../examples/payment/adapter.py)

```bash
# Evaluator runner ortamında WORKER_TOKEN olarak yalnızca evaluator token'ını tanımla.
export WORKFLOW_URL=https://workflow.example.org
python3 scripts/worker.py evaluator /opt/trusted/evaluator-adapter
```

| Rol | Adaptör çağrısı | Beklenen davranış |
| --- | --- | --- |
| Implementer | `adapter prepare` | Göreve ait kalıcı çalışma dizininde uygula, test et ve commit oluştur. stdout’a `{"sessionId":"…"}` yaz. |
| Implementer | `adapter publish` | Session kaydedildikten sonra dalı gönder ve draft PR’ı aç veya güncelle. Aynı dal/PR üzerinde tekrarlamayı destekle. |
| Evaluator | `adapter check` | İstenen SHA’yı temiz checkout’ta salt okunur incele. Gereksinimleri, diff’i ve önceki bulguları kullan. |
| CI | `adapter check` | Aynı SHA için korunan testleri bağımsız ortamda çalıştır. |

Adaptör stdin’den `id`, `runId`, `role`, `deadline` ve `payload` içeren JSON alır. Payload içinde hedef repo, base, branch, PR numarası, SHA, deneme, revizyon ve gereksinimler bulunur. `check` stdout’a örneğin `{"sha":"<checkout HEAD>","passed":false,"feedback":"Aynı anahtar için iki ödeme oluştu."}` yazar. Teşhis çıktıları stderr’e gider. Testin bulgu üretmesi geçerli bir sonuçtur. Adaptörün süreç hatası ise işin zaman aşımında müdahaleye gitmesine yol açar.

Özel runner doğrudan HTTP de kullanabilir. `POST /workers/{role}/claim` iş için 200, boş kuyruk için 204 döner. `POST /workers/{role}/{id}/result` yukarıdaki JSON’u kabul eder. Her iki istekte `Authorization: Bearer <rol tokenı>` gerekir. Claim, PostgreSQL satır kilidiyle aynı işin eşzamanlı olarak iki runner’a verilmesini önler.

### Codex CLI ile implementer ve evaluator

Aşağıdaki komutlar canlı adaptörün gövdesi için örnektir. Runner kimlik doğrulamasını, hedef repository checkout’unu ve PR yayınlama yetkisini kendi ortamında yapılandır. Görevi ve değerlendirme bulgularını JSON’dan prompt dosyasına veri olarak yaz. Checkout içindeki dosya yolları veya görev metni shell komutu olarak yorumlanmamalıdır.

```bash
# prepare: görev dalındaki kalıcı çalışma dizininde, loglar checkout dışında tutulur.
codex exec --json --sandbox workspace-write - < "$TASK_PROMPT" > "$RUN_LOG"
# JSONL içindeki thread.started olayından thread_id'yi al ve sessionId olarak bildir.
# Sonraki denemede aynı çalışma dizini ve korunmuş oturum dosyalarıyla devam et.
codex exec --sandbox workspace-write resume "$SESSION_ID" - < "$FIX_PROMPT"

# check: güncel SHA'ya sabitlenmiş yeni checkout ve izole bir evaluator ortamı kullan.
codex exec --ephemeral --sandbox read-only --output-schema "$REVIEW_SCHEMA" \
  --output-last-message "$VERDICT_FILE" - < "$REVIEW_PROMPT"
```

Implementer prompt’una görevi, kabul kriterlerini, test komutlarını ve varsa önceki bulguları ekle. Evaluator prompt’unda aynı kriterleri, incelenecek base/head diff’ini ve açık bulguları ver. Evaluator çıktısındaki `passed` ve `feedback` alanlarını aşağıdaki şemayla doğrula. Adaptör SHA’yı checkout’tan alıp sonuca ekler.

```json
{
  "type": "object",
  "properties": {"passed": {"type": "boolean"}, "feedback": {"type": "string"}},
  "required": ["passed", "feedback"],
  "additionalProperties": false
}
```

## Canlı kullanım sınırları

- Bu örnekte `READY_FOR_HUMAN_REVIEW` orkestratör durumudur. GitHub’daki draft bayrağını kaldırmak, GitHub Check yayımlamak ve Jira/Linear’a durum yazmak ek entegrasyonlardır. Hedef repoda zorunlu kontroller ve branch protection ayrıca yapılandırılır.
- Implementer session kimliği veritabanındadır. Session dosyaları ve çalışma dizini görev bazlı kalıcı volume gerektirir. CI ve evaluator için ayrı ortamlar kullan. Korumalı testleri ve worker adaptörlerini hedef PR’ın değiştiremeyeceği bir kaynaktan yükle. Orkestratör yetkilerini incelenen koda aktarma.
- İş zaman aşımı otomatik olarak işletim sistemi süreçlerini veya uzak makineleri durdurmaz. Worker ortamında süre ve compute/token bütçesi uygula. Müdahaleye düşen görev inceleme gerektirir. Otomatik yeniden açma, olay uzlaştırma, veri saklama politikası ve çok kiracılı kimlik yönetimi bu referansın kapsamı dışındadır.
