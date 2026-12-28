/**
 * Minimal i18n shim. Once the dictionary lands in `@mfe/i18n-dicts`,
 * swap this for the shared resolver used by other MFEs (mfe-users
 * `useUsersI18n` pattern).
 *
 * `t()` accepts any string for forward-compat with future keys; missing
 * keys fall through to the literal so a brand-new placeholder still
 * renders without crashing the page.
 */
const DICT_TR = {
  'endpointAdmin.title': 'Uç Birim Yönetimi',
  // Faz 22 ürün-yüzeyi in-MFE IA left-nav (platform-web #922, slice S1)
  'endpointAdmin.nav.section.devices': 'Cihazlar',
  'endpointAdmin.nav.section.software': 'Yazılım & Dağıtım',
  'endpointAdmin.nav.section.security': 'Güvenlik & Uyum',
  'endpointAdmin.nav.section.audit': 'Denetim',
  'endpointAdmin.nav.devices': 'Tüm Cihazlar',
  'endpointAdmin.nav.status': 'Servis Durumu',
  'endpointAdmin.nav.catalog': 'Yazılım Kataloğu',
  'endpointAdmin.nav.bundles': 'Onaylı Paketler',
  'endpointAdmin.nav.agentUpdates': 'Ajan Güncellemeleri',
  // platform-web#982 — dual-control inbox for destructive endpoint commands.
  'endpointAdmin.nav.commandApprovals': 'Komut Onayları',
  // platform-web#985 — UPDATE_AGENT'ta SUCCEEDED "yükseltildi" demek DEĞİL.
  // Ajan sözleşmesi (internal/selfupdate/contract.go) aşamayı ayrı taşır;
  // STAGED_ACTIVATION_READY "asla bir etkinleştirme durumu değildir" ve
  // etkinleştirme varsayılan kapalı ayrı bir adımdır.
  'endpointAdmin.command.updateStage.STAGED_ACTIVATION_READY':
    'İndirildi ve doğrulandı — etkinleştirme bekliyor (çalışan sürüm henüz değişmedi)',
  'endpointAdmin.command.updateStage.ACTIVATED': 'Etkinleştirildi — yeni sürüm çalışıyor',
  'endpointAdmin.command.updateStage.NOOP_ALREADY_CURRENT': 'Cihaz zaten hedef sürümdeydi',
  'endpointAdmin.command.updateStage.PENDING_REBOOT': 'Etkinleştirildi — yeniden başlatma bekliyor',
  'endpointAdmin.command.updateStage.ACTIVATION_FAILED': 'Etkinleştirme başarısız oldu',
  'endpointAdmin.command.updateStage.ROLLED_BACK': 'Geri alındı — önceki sürüme dönüldü',
  'endpointAdmin.command.updateStage.FAILED_STAGE': 'İndirme/doğrulama aşamasında düştü',
  'endpointAdmin.commandApproval.title': 'Bekleyen Komut Onayları',
  'endpointAdmin.commandApproval.subtitle':
    'Çift onay gerektiren uç birim komutları. Bir komutu gönderen kişi kendi komutunu onaylayamaz.',
  'endpointAdmin.commandApproval.loading': 'Bekleyen onaylar yükleniyor…',
  'endpointAdmin.commandApproval.loadError': 'Bekleyen onaylar yüklenemedi.',
  'endpointAdmin.commandApproval.empty': 'Bekleyen komut onayı yok.',
  'endpointAdmin.commandApproval.issuedBy': 'Gönderen:',
  'endpointAdmin.commandApproval.ownCommand':
    'Bu komutu siz gönderdiniz; kararı ikinci bir yönetici vermelidir.',
  'endpointAdmin.commandApproval.decide': 'Karar Ver',
  'endpointAdmin.commandApproval.approve': 'Onayla',
  'endpointAdmin.commandApproval.reject': 'Reddet',
  'endpointAdmin.commandApproval.reasonLabel': 'Gerekçe (reddetmek için zorunlu)',
  'endpointAdmin.commandApproval.rejectNeedsReason': 'Reddetmek için gerekçe girin.',
  'endpointAdmin.commandApproval.done.APPROVE': 'Onaylandı; komut cihaza gönderiliyor.',
  'endpointAdmin.commandApproval.done.REJECT': 'Reddedildi; komut cihaza gönderilmeyecek.',
  'endpointAdmin.commandApproval.error.selfApprove':
    'Kendi gönderdiğiniz komutu onaylayamazsınız; kararı ikinci bir yönetici vermelidir.',
  'endpointAdmin.commandApproval.error.conflict':
    'Bu komut artık onay beklemiyor (onaylanmış, reddedilmiş veya süresi geçmiş olabilir).',
  'endpointAdmin.commandApproval.error.generic': 'Onay kararı kaydedilemedi.',
  'endpointAdmin.nav.outdated': 'Güncellenebilir Yazılımlar',
  'endpointAdmin.nav.prohibited': 'Yasaklı Yazılımlar',
  'endpointAdmin.nav.softwareDiff': 'Yazılım Değişiklikleri',
  'endpointAdmin.nav.enrollments': 'Cihaz Kayıtları',
  'endpointAdmin.nav.compliance': 'Uyum Durumu',
  'endpointAdmin.nav.compliancePolicies': 'Uyum Politikaları',
  'endpointAdmin.nav.complianceGaps': 'Uyum Boşlukları',
  'endpointAdmin.nav.audit': 'Denetim Kayıtları',
  'endpointAdmin.status.heading': 'Servis Durumu',
  'endpointAdmin.status.loading': 'Durum yükleniyor...',
  'endpointAdmin.status.error': 'Durum bilgisi alınamadı.',
  'endpointAdmin.status.field.service': 'Servis',
  'endpointAdmin.status.field.status': 'Durum',
  'endpointAdmin.status.field.apiVersion': 'API Sürümü',
  'endpointAdmin.status.field.deviceCredentialProvider': 'Cihaz Kimlik Sağlayıcı',
  'endpointAdmin.status.field.timestamp': 'Ölçüm Zamanı',
  // (endpointAdmin.forbidden.* kaldırıldı — ForbiddenPage artık paylaşılan
  //  CapabilityState kind="forbidden" kullanıyor; tek forbidden kaynağı.)
  'endpointAdmin.devices.heading': 'Uç Birimler',
  'endpointAdmin.devices.loading': 'Cihazlar yükleniyor…',
  'endpointAdmin.devices.error': 'Cihaz listesi alınamadı.',
  // Toolbar bulk-action menu (left of İndir) — applies a device command to
  // every grid-selected device.
  'endpointAdmin.devices.bulk.trigger': 'İşlemler',
  'endpointAdmin.devices.bulk.running': 'İşleniyor…',
  'endpointAdmin.devices.bulk.noSelection': 'Önce listeden bir veya daha fazla cihaz seçin.',
  'endpointAdmin.devices.bulk.collect.label': 'Envanteri Şimdi Topla',
  'endpointAdmin.devices.bulk.collect.reason': 'Toplu envanter toplama (cihaz listesi)',
  'endpointAdmin.devices.bulk.evaluate.label': 'Uyumluluk Değerlendir',
  'endpointAdmin.devices.bulk.resultOk': '{action}: {count} cihaz için kuyruğa alındı.',
  'endpointAdmin.devices.bulk.resultPartial': '{action}: {ok} başarılı, {fail} başarısız.',
  'endpointAdmin.devices.bulk.resultOkSkipped':
    '{action}: {count} cihaz için kuyruğa alındı ({skipped} cihaz çevrimiçi değil, atlandı).',
  'endpointAdmin.devices.bulk.collect.noneOnline':
    'Seçili cihazların hiçbiri çevrimiçi değil; envanter toplanamaz.',
  'endpointAdmin.devices.bulk.lifecycle.decommission.label': 'Toplu Pasif Al',
  'endpointAdmin.devices.bulk.lifecycle.reactivate.label': 'Toplu Yeniden Etkinleştir',
  'endpointAdmin.devices.bulk.lifecycle.modal.title.decommission': 'Cihazları Toplu Pasif Al',
  'endpointAdmin.devices.bulk.lifecycle.modal.title.reactivate':
    'Cihazları Toplu Yeniden Etkinleştir',
  'endpointAdmin.devices.bulk.lifecycle.modal.warning.decommission':
    'Seçili cihazlar pasife alınacak: bekleyen komutlar, bakım jetonları ve açık kaldırma istekleri iptal edilir. Geri alınabilir — veriler silinmez ama iptal edilen işlemler otomatik geri kurulmaz.',
  'endpointAdmin.devices.bulk.lifecycle.modal.warning.reactivate':
    'Seçili cihazlar yeniden etkinleştirilecek. Çevrimiçi durumu bir sonraki heartbeat ile kazanılır.',
  'endpointAdmin.devices.bulk.lifecycle.modal.counts':
    'Seçili: {selected} · İşlenecek: {eligible} · Atlanacak: {skipped}',
  'endpointAdmin.devices.bulk.lifecycle.modal.ack': '{eligible} cihazı pasife alacağımı anlıyorum.',
  'endpointAdmin.devices.bulk.lifecycle.modal.error': 'İşlem sırasında bir hata oluştu.',
  'endpointAdmin.devices.bulk.lifecycle.noneEligible':
    'Seçili cihazların hiçbiri bu işlem için uygun değil.',
  'endpointAdmin.devices.bulk.lifecycle.result':
    'Toplu {action}: {ok} başarılı, {fail} başarısız, {skipped} atlandı.',
  'endpointAdmin.devices.forbidden': 'Cihaz listesini görüntüleme yetkiniz yok.',
  'endpointAdmin.devices.empty': 'Henüz kayıtlı cihaz yok.',
  'endpointAdmin.devices.countLabel': 'Toplam',
  'endpointAdmin.devices.col.hostname': 'Hostname',
  'endpointAdmin.devices.col.os': 'İşletim Sistemi',
  'endpointAdmin.devices.col.agentVersion': 'Ajan Sürümü',
  'endpointAdmin.devices.col.activeUser': 'Aktif Kullanıcı',
  'endpointAdmin.devices.col.status': 'Durum',
  'endpointAdmin.devices.col.lastSeenAt': 'Son Görülme',
  'endpointAdmin.devices.status.PENDING_ENROLLMENT': 'Kayıt bekliyor',
  'endpointAdmin.devices.status.ONLINE': 'Çevrim içi',
  'endpointAdmin.devices.status.STALE': 'Bekleme',
  'endpointAdmin.devices.status.OFFLINE': 'Çevrim dışı',
  'endpointAdmin.devices.status.DECOMMISSIONED': 'Hizmet dışı',
  // #1154 PR-3 — server-mode grid + İndir export
  'endpointAdmin.devices.subtitle':
    'Sunucu taraflı cihaz envanteri; filtre/sıralama ve İndir menüsünden Excel/CSV dışa aktarma.',
  'endpointAdmin.devices.quickFilterPlaceholder': 'Hostname, durum, ajan sürümü…',
  'endpointAdmin.softwareTriage.quickFilterPlaceholder': 'Hostname, paket, durum…',
  'endpointAdmin.softwareTriage.outdated.title': 'Güncellenebilir Yazılımlar',
  'endpointAdmin.softwareTriage.outdated.subtitle':
    'Güncelleme adayı olan cihazlar için odaklı liste.',
  'endpointAdmin.softwareTriage.prohibited.title': 'Yasaklı Yazılım Bulguları',
  'endpointAdmin.softwareTriage.prohibited.subtitle':
    'Denylist eşleşmesi olan cihazlar için triage listesi.',
  'endpointAdmin.softwareTriage.diff.title': 'Yazılım Değişim Listesi',
  'endpointAdmin.softwareTriage.diff.subtitle':
    'Son iki envanter karşılaştırmasında değişim görülen cihazlar.',
  'endpointAdmin.devices.col.domain': 'Etki Alanı',
  'endpointAdmin.devices.col.memoryUsedPercent': 'Bellek %',
  'endpointAdmin.devices.col.lowDisk': 'Düşük Disk',
  'endpointAdmin.devices.col.uptimeDays': 'Çalışma (gün)',
  'endpointAdmin.devices.col.longUptime': 'Uzun Çalışma Uyarısı',
  'endpointAdmin.devices.col.upgradeCount': 'Güncellenebilir Yazılım',
  'endpointAdmin.devices.col.upgradeTruncated': 'Güncellik Liste Kırpıldı',
  // WEB-015 v2-a (DeviceGridColumns SCHEMA_VERSION = 3): prohibited-software + app-control kolonları
  'endpointAdmin.devices.col.prohibitedStatus': 'Yasaklı Yazılım Durumu',
  'endpointAdmin.devices.col.prohibitedDecision': 'Uygunluk Kararı',
  'endpointAdmin.devices.col.prohibitedFindingsCount': 'Yasaklı Yazılım Bulgu Sayısı',
  'endpointAdmin.devices.col.wdacMode': 'WDAC Modu',
  'endpointAdmin.devices.col.appIdSvcState': 'AppIDSvc Durumu',
  // Cell + Set Filter value labels (raw enum domain → i18n label; raw codes stay backend-canonical)
  // Codex 019e87aa iter-2 P1 must_fix: backend `prohibited_status = OK` means
  // `pe.id IS NOT NULL` (an evaluation row exists) — NOT compliance success.
  // The actual compliance verdict lives in `prohibited_decision`. Labelling
  // OK as "Uygun" / "Compliant" with success-green would render a
  // contradictory row when decision = UNAUTHORIZED. So OK ⇒ "Değerlendirildi"
  // (neutral/info tone); COMPLIANT semantics stays on `prohibited_decision`.
  'endpointAdmin.devices.prohibitedStatus.NO_EVALUATION': 'Değerlendirilmedi',
  'endpointAdmin.devices.prohibitedStatus.OK': 'Değerlendirildi',
  // Backend `ComplianceDecision` enum: COMPLIANT, NON_COMPLIANT, UNAUTHORIZED,
  // UNKNOWN. LIVE WEB-015 v2-a smoke surfaced `decision=UNKNOWN`; the v0
  // tuple's `INSUFFICIENT_DATA` was a draft-time guess the backend never
  // emits, replaced here with the two ladder tiers it actually produces
  // (NON_COMPLIANT for REQUIRED-policy misses, UNKNOWN for telemetry-
  // insufficient paths).
  'endpointAdmin.devices.prohibitedDecision.COMPLIANT': 'Uyumlu',
  'endpointAdmin.devices.prohibitedDecision.NON_COMPLIANT': 'Uyumsuz',
  'endpointAdmin.devices.prohibitedDecision.UNAUTHORIZED': 'Yetkisiz',
  'endpointAdmin.devices.prohibitedDecision.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.devices.wdacMode.OFF': 'Kapalı',
  'endpointAdmin.devices.wdacMode.AUDIT': 'Denetim',
  'endpointAdmin.devices.wdacMode.ENFORCE': 'Zorunlu',
  'endpointAdmin.devices.wdacMode.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.devices.appIdSvcState.RUNNING': 'Çalışıyor',
  'endpointAdmin.devices.appIdSvcState.STOPPED': 'Durduruldu',
  'endpointAdmin.devices.appIdSvcState.DISABLED': 'Devre Dışı',
  'endpointAdmin.devices.appIdSvcState.UNKNOWN': 'Bilinmiyor',
  // WEB-015 v2-b (DeviceGridColumns SCHEMA_VERSION = 4): AG-038 diagnostics + AG-040 startup + AG-039 services sentinels
  'endpointAdmin.devices.col.diagnosticsLatency': 'Ajan Son Poll Gecikmesi (ms)',
  'endpointAdmin.devices.col.diagnosticsLastErrorCode': 'Ajan Son Hata Kodu',
  'endpointAdmin.devices.col.diagnosticsLastErrorAt': 'Ajan Son Hata Zamanı',
  'endpointAdmin.devices.col.startupRdpEnabled': 'Başlangıç RDP Etkin',
  'endpointAdmin.devices.col.startupFirewallEventLog': 'Başlangıç Firewall Olay Günlüğü',
  'endpointAdmin.devices.col.servicesCriticalStopped': 'Kritik Durdurulmuş Servis Sayısı',
  // WEB-015 v2-d (backend SCHEMA_VERSION = 5): BE-024c DiffCache labels.
  'endpointAdmin.devices.col.softwareDiffStatus': 'Yazılım Diff Durumu',
  'endpointAdmin.devices.col.softwareDiffAdded': 'Yazılım Eklenen',
  'endpointAdmin.devices.col.softwareDiffRemoved': 'Yazılım Kaldırılan',
  'endpointAdmin.devices.col.softwareDiffVersionChanged': 'Yazılım Sürüm Değişen',
  'endpointAdmin.devices.col.outdatedDiffStatus': 'Güncel Olmayan Diff Durumu',
  'endpointAdmin.devices.col.outdatedDiffAdded': 'Güncel Olmayan Eklenen',
  'endpointAdmin.devices.col.outdatedDiffRemoved': 'Güncel Olmayan Kaldırılan',
  'endpointAdmin.devices.col.outdatedDiffVersionChanged': 'Güncel Olmayan Sürüm Değişen',
  'endpointAdmin.devices.col.outdatedDiffAvailableBumped':
    'Güncel Olmayan Erişilebilir Sürüm Değişen',
  'endpointAdmin.export.rowLimitExceeded':
    'Dışa aktarma {limit} satır sınırını aşıyor; görünümü (filtre) daraltıp tekrar deneyin.',
  'endpointAdmin.export.failed': 'Dışa aktarma başlatılamadı.',
  // WEB-015 — Inventory CSV export (RBAC-gated, client-side)
  'endpointAdmin.export.csvLabel': 'CSV indir',
  'endpointAdmin.export.csvAria': 'Cihaz envanterini CSV olarak indir',
  'endpointAdmin.export.emptyHint': 'Dışa aktarılacak kayıt yok.',
  'endpointAdmin.export.truncatedNotice':
    'İlk {writtenRows} / {totalRows} satır dışa aktarıldı (üst sınır {rowCap}).',
  // #1146 — bulk snapshot column readiness (loading / fetch error /
  // per-group truncation). State, not past-tense export.
  'endpointAdmin.export.snapshotsLoading': 'Sağlık/güncellik kolonları hazırlanıyor…',
  'endpointAdmin.export.snapshotsUnavailable':
    'Sağlık/güncellik kolonları alınamadı; yalnızca temel envanter kolonları dışa aktarılabilir.',
  'endpointAdmin.export.snapshotsTruncated':
    'Filo limiti ({limit}) aşıldı; {groups} kolonları bu dışa aktarımda atlandı.',
  'endpointAdmin.export.groupHealth': 'sağlık',
  'endpointAdmin.export.groupOutdated': 'güncellik',
  // WEB-015 v2 — Device-health (AG-033) + outdated-software (AG-036)
  // summary export columns + fail-closed sentinel values.
  'endpointAdmin.export.val.yes': 'Evet',
  'endpointAdmin.export.val.no': 'Hayır',
  'endpointAdmin.export.val.unsupported': 'Desteklenmiyor',
  'endpointAdmin.export.val.incomplete': 'Eksik',
  'endpointAdmin.export.col.health.supported': 'Sağlık: Destekleniyor',
  'endpointAdmin.export.col.health.probeComplete': 'Sağlık: Probe Tamam',
  'endpointAdmin.export.col.health.anyLowDisk': 'Sağlık: Düşük Disk',
  'endpointAdmin.export.col.health.memoryUsedPercent': 'Sağlık: Bellek Kullanım %',
  'endpointAdmin.export.col.health.memoryHighPressure': 'Sağlık: Yüksek Bellek Baskısı',
  'endpointAdmin.export.col.health.uptimeDays': 'Sağlık: Çalışma Süresi (gün)',
  'endpointAdmin.export.col.health.longUptimeWarning': 'Sağlık: Uzun Çalışma Süresi',
  'endpointAdmin.export.col.outdated.supported': 'Güncellik: Destekleniyor',
  'endpointAdmin.export.col.outdated.probeComplete': 'Güncellik: Probe Tamam',
  'endpointAdmin.export.col.outdated.hasUpgrades': 'Güncellik: Yükseltme Var',
  'endpointAdmin.export.col.outdated.upgradeCount': 'Güncellik: Yükseltilebilir Sayısı',
  'endpointAdmin.export.col.outdated.possiblyTruncated': 'Güncellik: Liste Kısaltılmış Olabilir',
  'endpointAdmin.audit.heading': 'Denetim Olayları',
  'endpointAdmin.audit.subtitle': 'Son 50 olay',
  'endpointAdmin.audit.refreshing': 'Yenileniyor…',
  'endpointAdmin.audit.loading': 'Denetim olayları yükleniyor…',
  'endpointAdmin.audit.error': 'Denetim olayları alınamadı.',
  'endpointAdmin.audit.forbidden': 'Denetim olaylarını görüntüleme yetkiniz yok.',
  'endpointAdmin.audit.empty': 'Bu filtreyle eşleşen denetim olayı yok.',
  'endpointAdmin.audit.filter.deviceId': 'Cihaz ID (UUID)',
  'endpointAdmin.audit.filter.deviceIdInvalid':
    'Geçerli bir UUID girin (örn. xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx). Filtre tam UUID girene kadar uygulanmaz.',
  'endpointAdmin.audit.filter.eventType': 'Olay türü',
  'endpointAdmin.audit.col.occurredAt': 'Zaman',
  'endpointAdmin.audit.col.eventType': 'Olay',
  'endpointAdmin.audit.col.action': 'İşlem',
  'endpointAdmin.audit.col.deviceId': 'Cihaz',
  'endpointAdmin.audit.col.commandId': 'Komut',
  'endpointAdmin.audit.col.subject': 'İşlemi Yapan',
  // Drawer
  'endpointAdmin.drawer.close': 'Kapat',
  'endpointAdmin.drawer.tab.detay': 'Detay',
  'endpointAdmin.drawer.tab.islemler': 'İşlemler',
  'endpointAdmin.drawer.tab.audit': 'Denetim Geçmişi',
  // platform-web#1212 — one top-level tab for all software views; the six
  // section labels below are the tabs of its secondary switcher, so they
  // drop the "Yazılım" prefix the parent tab already carries.
  'endpointAdmin.drawer.tab.software': 'Yazılımlar',
  'endpointAdmin.drawer.software.sectionsLabel': 'Yazılım bölümleri',
  'endpointAdmin.drawer.tab.inventory': 'Yüklü',
  'endpointAdmin.drawer.tab.hardware': 'Donanım',
  'endpointAdmin.drawer.tab.health': 'Sağlık',
  'endpointAdmin.drawer.tab.outdatedSoftware': 'Güncel Olmayan',
  'endpointAdmin.drawer.tab.hotfixPosture': 'Hotfix Duruşu',
  'endpointAdmin.drawer.tab.diagnostics': 'Agent Tanılaması',
  'endpointAdmin.drawer.tab.services': 'Hizmetler',
  'endpointAdmin.drawer.tab.startupExposure': 'Başlangıç + Maruziyet',
  'endpointAdmin.drawer.tab.appControl': 'Uygulama Kontrolü',
  'endpointAdmin.drawer.tab.displayPolicy': 'Görüntü Politikası',
  'endpointAdmin.displayPolicy.title': 'Görüntü Politikası (ekran koruyucu + duvar kâğıdı)',
  'endpointAdmin.displayPolicy.loading': 'Yükleniyor…',
  'endpointAdmin.displayPolicy.featureDisabled':
    'Görüntü politikası yüzeyi şu an kapalı (özellik bayrağı: endpoint-admin.display-policy.enabled).',
  'endpointAdmin.displayPolicy.noPolicy': 'Bu cihaz için yönetilen görüntü politikası yok.',
  'endpointAdmin.displayPolicy.current.heading': 'Mevcut istenen durum',
  'endpointAdmin.displayPolicy.current.operation': 'İşlem',
  'endpointAdmin.displayPolicy.current.screensaver': 'Ekran koruyucu',
  'endpointAdmin.displayPolicy.current.wallpaper': 'Duvar kâğıdı',
  'endpointAdmin.displayPolicy.current.lastEnforcement': 'Son uygulama durumu',
  'endpointAdmin.displayPolicy.openProposal': 'Onay bekleyen öneri',
  'endpointAdmin.displayPolicy.form.enforceHeading': 'Politika öner (ENFORCE)',
  'endpointAdmin.displayPolicy.form.screensaverEnabled': 'Ekran koruyucu etkin',
  'endpointAdmin.displayPolicy.form.timeoutSeconds': 'Zaman aşımı (sn)',
  'endpointAdmin.displayPolicy.form.secureOnResume': 'Devamda kilit (parola iste)',
  'endpointAdmin.displayPolicy.form.scrPath': 'Ekran koruyucu (.scr)',
  'endpointAdmin.displayPolicy.form.wallpaperEnabled': 'Duvar kâğıdı yönet',
  'endpointAdmin.displayPolicy.form.style': 'Stil',
  'endpointAdmin.displayPolicy.form.userCannotChange': 'Kullanıcı değiştiremez',
  'endpointAdmin.displayPolicy.form.assetRef': 'Görsel referansı',
  'endpointAdmin.displayPolicy.form.reason': 'Gerekçe',
  'endpointAdmin.displayPolicy.action.propose': 'Öner',
  'endpointAdmin.displayPolicy.action.proposing': 'Öneriliyor…',
  'endpointAdmin.displayPolicy.action.clear': 'Temizle (CLEAR)',
  'endpointAdmin.displayPolicy.action.clearing': 'Temizleniyor…',
  'endpointAdmin.displayPolicy.reasonRequired': 'Gerekçe zorunludur.',
  'endpointAdmin.displayPolicy.timeoutInvalid':
    'Ekran koruyucu zaman aşımı 60–86400 saniye arasında olmalıdır.',
  'endpointAdmin.displayPolicy.error.generic': 'İşlem başarısız oldu.',
  'endpointAdmin.displayPolicy.makerCheckerHint':
    'Her değişiklik maker-checker: PENDING bir komut oluşturulur; İşlemler sekmesinden ikinci bir yönetici onaylamadan uygulanmaz.',
  'endpointAdmin.drawer.tab.softwareDiff': 'Değişimler',
  'endpointAdmin.drawer.tab.outdatedSoftwareDiff': 'Güncel Olmayan Değişimler',
  'endpointAdmin.drawer.tab.prohibitedSoftware': 'Yasaklı',
  'endpointAdmin.drawer.tab.softwareCatalog': 'Katalog',
  // WEB-017 — Enrollment management (Faz 22.5.x)
  'endpointAdmin.enrollments.page.title': 'Cihaz Kayıt Yönetimi',
  'endpointAdmin.enrollments.page.description':
    'Yeni Windows cihazı kaydı oluşturun veya komut alamayan kayıtlı bir cihaz için onarım/yeniden kayıt hedefi seçin. Sağlıklı cihazların normal güncelleme ve TPM/sertifika yenileme işlemleri Tüm Cihazlar ekranından yönetilir.',
  'endpointAdmin.enrollments.page.createButton': 'Yeni Enrollment Oluştur',
  'endpointAdmin.enrollments.page.loading': 'Enrollment listesi yükleniyor…',
  'endpointAdmin.enrollments.page.refreshing': 'Liste güncelleniyor…',
  'endpointAdmin.enrollments.page.empty': 'Henüz enrollment yok.',
  'endpointAdmin.enrollments.page.error':
    'Enrollment listesi alınamadı. Tekrar deneyin veya yöneticinizle görüşün.',
  'endpointAdmin.enrollments.page.forbidden': 'Bu sayfa için yetkiniz yok. Yöneticinizle görüşün.',
  'endpointAdmin.enrollments.page.notDeployed':
    'Enrollment yönetim sayfası henüz bu ortama dağıtılmamış (backend 404). Sistem yöneticinizle görüşün.',
  'endpointAdmin.enrollments.table.id': 'ID',
  'endpointAdmin.enrollments.table.note': 'Açıklama',
  'endpointAdmin.enrollments.table.status': 'Durum',
  'endpointAdmin.enrollments.table.requestedBy': 'Talep Eden',
  'endpointAdmin.enrollments.table.expiresAt': 'Geçerlilik',
  'endpointAdmin.enrollments.table.consumedAt': 'Kullanıldı',
  'endpointAdmin.enrollments.table.deviceId': 'Cihaz',
  'endpointAdmin.enrollments.dialog.title': 'Yeni Enrollment Oluştur',
  'endpointAdmin.enrollments.dialog.newDeviceOnlyHelp':
    'Yeni cihazın ilk kurulumunda kullanılacak tek kullanımlık kayıt oluşturulur.',
  'endpointAdmin.enrollments.dialog.existingDeviceRecoveryHelp':
    'Bu yol yalnız komut alamayan eski veya bozuk bir ajanı onarmak ve aynı cihaz kimliğiyle yeniden kaydetmek içindir. Sağlıklı cihazlarda Tüm Cihazlar > İşlemler yolunu kullanın.',
  'endpointAdmin.enrollments.dialog.targetLabel': 'Kayıt hedefi',
  'endpointAdmin.enrollments.dialog.targetNew': 'Yeni cihaz',
  'endpointAdmin.enrollments.dialog.targetExisting': 'Kayıtlı cihazı onar / yeniden kaydet',
  'endpointAdmin.enrollments.dialog.deviceLabel': 'Hedef cihaz',
  'endpointAdmin.enrollments.dialog.devicePlaceholder': 'Cihaz seçin',
  'endpointAdmin.enrollments.dialog.devicesLoading': 'Cihazlar yükleniyor…',
  'endpointAdmin.enrollments.dialog.devicesError': 'Cihaz listesi alınamadı.',
  'endpointAdmin.enrollments.dialog.devicesEmpty': 'Onarılabilir kayıtlı cihaz bulunamadı.',
  'endpointAdmin.enrollments.dialog.expiresLabel': 'Geçerlilik (dakika)',
  'endpointAdmin.enrollments.dialog.noteLabel': 'Açıklama (opsiyonel)',
  'endpointAdmin.enrollments.dialog.cancel': 'İptal',
  'endpointAdmin.enrollments.dialog.submit': 'Oluştur',
  'endpointAdmin.enrollments.dialog.submitting': 'Oluşturuluyor…',
  'endpointAdmin.enrollments.dialog.close': 'Kapat',
  'endpointAdmin.enrollments.dialog.forbiddenTitle': 'Yetki Yok',
  'endpointAdmin.enrollments.dialog.forbiddenBody':
    'Enrollment oluşturmak için MANAGER yetkisi gereklidir. Yöneticinizle görüşün.',
  'endpointAdmin.enrollments.dialog.errorExpiresRange':
    'Geçerlilik süresi 1 ile 10080 (7 gün) arasında olmalı.',
  'endpointAdmin.enrollments.dialog.errorNoteLength': 'Açıklama 512 karakteri aşamaz.',
  'endpointAdmin.enrollments.dialog.errorDeviceRequired': 'Yenilenecek cihazı seçin.',
  'endpointAdmin.enrollments.dialog.errorDeviceMismatch':
    'Sunucunun token hedefi istekle eşleşmedi. Güvenlik için token gösterilmedi; tekrar deneyin.',
  'endpointAdmin.enrollments.dialog.errorGeneric': 'Enrollment oluşturulamadı. Tekrar deneyin.',
  'endpointAdmin.enrollments.modal.title': 'Enrollment Token (Tek Defa Görünür)',
  'endpointAdmin.enrollments.modal.warning':
    'Bu token yalnızca şimdi gösterilir. Kapattıktan sonra tekrar görüntülenemez. Hemen güvenli bir yere kopyalayın veya aşağıdaki komutu hedef cihaza yapıştırın.',
  'endpointAdmin.enrollments.modal.renewalWarning':
    'Bu tek kullanımlık onarım işlemi seçilen mevcut cihaza bağlıdır. Sağlıklı ajanlarda bu ekranı kapatın ve Tüm Cihazlar > İşlemler yolundaki tarayıcı güncelleme veya TPM yenileme işlemini kullanın.',
  'endpointAdmin.enrollments.modal.enterpriseTitle': 'Önerilen Kurulum Yolu',
  'endpointAdmin.enrollments.modal.enterpriseInstallHelp':
    'İmzalı ajan paketini indirin ve kurumunuzun Intune, GPO veya SCCM dağıtım süreciyle hedef cihaza kurun. Windows üzerinde yükseltilmiş kurulum gereklidir; tarayıcı uzaktaki bilgisayarda sessiz yönetici kodu çalıştırmaz.',
  'endpointAdmin.enrollments.modal.enterpriseRecoveryHelp':
    'Komut alamayan eski veya bozuk ajanı kurumunuzun Intune, GPO veya SCCM dağıtım süreciyle imzalı paket kullanarak yerinde onarın. Sağlıklı ajanlarda bu kurtarma yolunu kullanmayın.',
  'endpointAdmin.enrollments.modal.downloadPackage': 'İmzalı Ajan Paketini İndir',
  'endpointAdmin.enrollments.modal.packagePreparing': 'Güncel imzalı paket doğrulanıyor…',
  'endpointAdmin.enrollments.modal.breakGlassLabel':
    'İleri Düzey Break-glass: Administrator PowerShell',
  'endpointAdmin.enrollments.modal.breakGlassHelp':
    'Yalnız kurumsal dağıtım kullanılamıyorsa ve hedef Windows cihazının başındaysanız açın. Bu manuel yol ana ürün akışı değildir; işlem Windows yükseltmesi ve yerel operatör sorumluluğu gerektirir.',
  'endpointAdmin.enrollments.modal.tokenLabel': 'Token',
  'endpointAdmin.enrollments.modal.oneCommandLabel': 'Tek Komut Kurulum (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.oneCommandHelp':
    'Bu komut güncel agent sürümü için geçerlidir. Administrator PowerShell’e yapıştırın; kurulum hash hatası verirse yeni bir token oluşturun.',
  'endpointAdmin.enrollments.modal.renewalCommandLabel':
    'TPM / Sertifika Yenileme (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.renewalCommandHelp':
    'Yüklü ajanla TPM kimliğini seçilen cihaza yeniler, hizmeti yeniden başlatır ve işlem sonunda hassas ortam değişkenlerini temizler.',
  'endpointAdmin.enrollments.modal.repairCommandLabel':
    'Ajanı Onar / Güncelle (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.repairCommandHelp':
    'Seçilen cihazdaki eski veya sürümü doğrulanamayan ajanı güncel imzalı paketle yerinde onarır. İşlem başarıyla tamamlandıktan sonra TPM/sertifika yenilemesi için bu sayfadan yeni bir token oluşturun.',
  'endpointAdmin.enrollments.modal.oneCommandLoading': 'Kurulum komutu hazırlanıyor…',
  'endpointAdmin.enrollments.modal.oneCommandError':
    'Güncel paket bilgisi alınamadı; güvenilir tek-komut şu an üretilemiyor. Tekrar deneyin veya aşağıdaki manuel adımları kullanın.',
  'endpointAdmin.enrollments.modal.retry': 'Tekrar Dene',
  'endpointAdmin.enrollments.modal.manualLabel': 'Manuel Kurulum (Gelişmiş)',
  'endpointAdmin.enrollments.modal.manualHelp':
    'Paketi (EndpointAgent.zip) zaten indirip çıkardıysanız, çıkarılan klasörde Administrator PowerShell ile çalıştırın.',
  'endpointAdmin.enrollments.modal.expiresLabel': 'Geçerlilik',
  'endpointAdmin.enrollments.modal.copy': 'Kopyala',
  'endpointAdmin.enrollments.modal.copied': 'Kopyalandı ✓',
  'endpointAdmin.enrollments.modal.close': 'Kapat',
  // WEB-013 — Hardware inventory tab (Faz 22.5.2 / 22.5.5)
  'endpointAdmin.drawer.inventory.hardware.title': 'Donanım Envanteri',
  'endpointAdmin.drawer.inventory.hardware.empty':
    'Bu cihaz için henüz donanım envanteri toplanmamış. İşlemler sekmesinden "Envanteri Şimdi Topla" ile başlatın.',
  'endpointAdmin.drawer.inventory.hardware.summary.cpu': 'İşlemci',
  'endpointAdmin.drawer.inventory.hardware.summary.ram': 'Bellek',
  'endpointAdmin.drawer.inventory.hardware.summary.os': 'İşletim Sistemi',
  'endpointAdmin.drawer.inventory.hardware.summary.bios': 'BIOS',
  'endpointAdmin.drawer.inventory.hardware.summary.manufacturer': 'Üretici / Model',
  'endpointAdmin.drawer.inventory.hardware.summary.domain': 'Etki Alanı',
  'endpointAdmin.drawer.inventory.hardware.summary.workgroup': 'Çalışma Grubu',
  'endpointAdmin.drawer.inventory.hardware.summary.lastBoot': 'Son Açılış',
  'endpointAdmin.drawer.inventory.hardware.summary.collectedAt': 'Toplama Zamanı',
  'endpointAdmin.drawer.inventory.hardware.disks.title': 'Diskler',
  'endpointAdmin.drawer.inventory.hardware.disks.empty': 'Disk bilgisi bulunamadı.',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.devicePath': 'Sürücü',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.model': 'Model',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.mediaType': 'Medya',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.busType': 'Veri Yolu',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.capacity': 'Kapasite',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.free': 'Boş',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.removable': 'Çıkarılabilir',
  'endpointAdmin.drawer.inventory.hardware.nics.title': 'Ağ Arayüzleri',
  'endpointAdmin.drawer.inventory.hardware.nics.empty': 'Ağ arayüzü bulunamadı.',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.name': 'Arayüz',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.mac': 'MAC',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.ips': 'IP Adresleri',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.type': 'Tür',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.linkState': 'Bağlantı',
  'endpointAdmin.drawer.inventory.hardware.probeErrors.title': 'Probe Hataları',
  'endpointAdmin.drawer.inventory.hardware.history.title': 'Geçmiş Anlık Görüntüler',
  'endpointAdmin.drawer.inventory.hardware.history.empty': 'Henüz geçmiş kayıt bulunamadı.',
  'endpointAdmin.drawer.inventory.hardware.history.prev': 'Önceki',
  'endpointAdmin.drawer.inventory.hardware.history.next': 'Sonraki',
  'endpointAdmin.drawer.inventory.hardware.history.pageInfo': 'Sayfa',
  // Device health (AG-033) — Faz 22.5 second wave
  'endpointAdmin.drawer.deviceHealth.title': 'Cihaz Sağlığı',
  'endpointAdmin.drawer.deviceHealth.loading': 'Cihaz sağlığı yükleniyor…',
  'endpointAdmin.drawer.deviceHealth.error': 'Cihaz sağlığı alınamadı.',
  'endpointAdmin.drawer.deviceHealth.forbidden':
    'Bu cihazın sağlık bilgisini görüntüleme yetkiniz yok.',
  'endpointAdmin.drawer.deviceHealth.empty':
    'Bu cihaz için henüz sağlık verisi toplanmadı. İşlemler sekmesinden "Envanteri Şimdi Topla" ile tetikleyin.',
  'endpointAdmin.drawer.deviceHealth.unsupported':
    'Cihaz sağlığı probe’u bu cihazda desteklenmiyor (Windows dışı çalışma ortamı).',
  'endpointAdmin.drawer.deviceHealth.incomplete':
    'Kanıt eksik: sağlık probe’u tamamlanamadı. Aşağıdaki probe hatalarına bakın; değerler güvenilir değil.',
  'endpointAdmin.drawer.deviceHealth.disks.title': 'Diskler',
  'endpointAdmin.drawer.deviceHealth.disks.empty': 'Sabit disk bulunamadı.',
  'endpointAdmin.drawer.deviceHealth.disks.lowDisk': 'Düşük Disk',
  'endpointAdmin.drawer.deviceHealth.disks.ok': 'Yeterli',
  'endpointAdmin.drawer.deviceHealth.disks.anyLowDisk': 'Düşük disk uyarısı',
  'endpointAdmin.drawer.deviceHealth.disks.truncated': 'Disk listesi kısaltıldı',
  'endpointAdmin.drawer.deviceHealth.disks.columns.driveLetter': 'Sürücü',
  'endpointAdmin.drawer.deviceHealth.disks.columns.freePercent': 'Boş %',
  'endpointAdmin.drawer.deviceHealth.disks.columns.free': 'Boş',
  'endpointAdmin.drawer.deviceHealth.disks.columns.total': 'Toplam',
  'endpointAdmin.drawer.deviceHealth.disks.columns.status': 'Durum',
  'endpointAdmin.drawer.deviceHealth.memory.title': 'Bellek',
  'endpointAdmin.drawer.deviceHealth.memory.usedPercent': 'Kullanım %',
  'endpointAdmin.drawer.deviceHealth.memory.highPressure': 'Yüksek Baskı',
  'endpointAdmin.drawer.deviceHealth.uptime.title': 'Çalışma Süresi',
  'endpointAdmin.drawer.deviceHealth.uptime.days': 'Gün',
  'endpointAdmin.drawer.deviceHealth.uptime.longUptime': 'Uzun Çalışma Süresi',
  'endpointAdmin.drawer.deviceHealth.uptime.lastBoot': 'Son Açılış',
  'endpointAdmin.drawer.deviceHealth.meta.sourceUsed': 'Kaynak',
  'endpointAdmin.drawer.deviceHealth.meta.probeDuration': 'Probe Süresi',
  'endpointAdmin.drawer.deviceHealth.probeErrors.title': 'Probe Hataları',
  'endpointAdmin.drawer.deviceHealth.history.title': 'Geçmiş Anlık Görüntüler',
  'endpointAdmin.drawer.deviceHealth.history.empty': 'Henüz geçmiş kayıt bulunamadı.',
  'endpointAdmin.drawer.deviceHealth.history.prev': 'Önceki',
  'endpointAdmin.drawer.deviceHealth.history.next': 'Sonraki',
  'endpointAdmin.drawer.deviceHealth.history.pageInfo': 'Sayfa',
  'endpointAdmin.drawer.deviceHealth.history.memShort': 'bellek',
  'endpointAdmin.drawer.deviceHealth.history.disksShort': 'disk',
  // AG-036 — Outdated software (Faz 22.5 Track C)
  'endpointAdmin.drawer.outdatedSoftware.title': 'Güncel Olmayan Yazılım',
  'endpointAdmin.drawer.outdatedSoftware.loading': 'Güncel olmayan yazılım bilgisi yükleniyor…',
  'endpointAdmin.drawer.outdatedSoftware.error': 'Güncel olmayan yazılım bilgisi alınamadı.',
  'endpointAdmin.drawer.outdatedSoftware.forbidden':
    'Bu cihazın güncel olmayan yazılım bilgisini görüntüleme yetkiniz yok.',
  'endpointAdmin.drawer.outdatedSoftware.empty':
    'Bu cihaz için henüz güncel olmayan yazılım verisi toplanmadı. İşlemler sekmesinden "Envanteri Şimdi Topla" ile tetikleyin.',
  'endpointAdmin.drawer.outdatedSoftware.unsupported':
    'Güncel olmayan yazılım probe’u bu cihazda desteklenmiyor (Windows dışı çalışma ortamı).',
  'endpointAdmin.drawer.outdatedSoftware.incomplete':
    'Kanıt eksik: yazılım probe’u tamamlanamadı. Aşağıdaki probe hatalarına bakın; liste güvenilir değil.',
  'endpointAdmin.drawer.outdatedSoftware.packages.title': 'Yükseltilebilir Paketler',
  'endpointAdmin.drawer.outdatedSoftware.packages.upgradeable': 'yükseltilebilir',
  'endpointAdmin.drawer.outdatedSoftware.packages.empty': 'Yükseltilebilir paket yok.',
  'endpointAdmin.drawer.outdatedSoftware.packages.possiblyTruncated': 'Liste kısaltılmış olabilir',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.packageId': 'Paket',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.installedVersion': 'Kurulu Sürüm',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.availableVersion': 'Mevcut Sürüm',
  'endpointAdmin.drawer.outdatedSoftware.meta.sourceUsed': 'Kaynak',
  'endpointAdmin.drawer.outdatedSoftware.meta.probeDuration': 'Probe Süresi',
  'endpointAdmin.drawer.outdatedSoftware.probeErrors.title': 'Probe Hataları',
  'endpointAdmin.drawer.outdatedSoftware.history.title': 'Geçmiş Anlık Görüntüler',
  'endpointAdmin.drawer.outdatedSoftware.history.empty': 'Henüz geçmiş kayıt bulunamadı.',
  'endpointAdmin.drawer.outdatedSoftware.history.prev': 'Önceki',
  'endpointAdmin.drawer.outdatedSoftware.history.next': 'Sonraki',
  'endpointAdmin.drawer.outdatedSoftware.history.pageInfo': 'Sayfa',
  'endpointAdmin.drawer.outdatedSoftware.history.upgradeableShort': 'yükseltilebilir',
  'endpointAdmin.drawer.outdatedSoftware.history.incompleteShort': 'eksik',
  'endpointAdmin.drawer.outdatedSoftware.history.truncatedShort': 'kısaltılmış olabilir',
  // AG-037 — Hotfix posture (Faz 22.5 Track C, WEB-014G)
  'endpointAdmin.drawer.hotfixPosture.title': 'Windows Update / Hotfix Duruşu',
  'endpointAdmin.drawer.hotfixPosture.loading': 'Hotfix duruş bilgisi yükleniyor…',
  'endpointAdmin.drawer.hotfixPosture.error': 'Hotfix duruş bilgisi alınamadı.',
  'endpointAdmin.drawer.hotfixPosture.forbidden':
    'Bu cihazın hotfix duruşunu görüntüleme yetkiniz yok.',
  'endpointAdmin.drawer.hotfixPosture.empty':
    "Bu cihaz için henüz hotfix duruş anlık görüntüsü alınmadı. İşlemler sekmesinden COLLECT_INVENTORY komutunda includeHotfixPosture:true payload'ı ile tetikleyin.",
  'endpointAdmin.drawer.hotfixPosture.unsupported':
    "Hotfix duruş probe'u bu cihazda desteklenmiyor (Windows dışı çalışma ortamı).",
  'endpointAdmin.drawer.hotfixPosture.incomplete':
    "Kanıt eksik: hotfix probe'u tamamlanamadı. Aşağıdaki probe hatalarına bakın; liste güvenilir değil.",
  'endpointAdmin.drawer.hotfixPosture.meta.installedSource': 'Kurulu kaynak',
  'endpointAdmin.drawer.hotfixPosture.meta.pendingSource': 'Bekleyen kaynak',
  'endpointAdmin.drawer.hotfixPosture.meta.healthSource': 'Sağlık kaynağı',
  'endpointAdmin.drawer.hotfixPosture.meta.collectedAt': 'Toplama zamanı',
  'endpointAdmin.drawer.hotfixPosture.installed.title': "Kurulu Hotfix'ler",
  'endpointAdmin.drawer.hotfixPosture.installed.empty': 'Kurulu hotfix verisi yok.',
  'endpointAdmin.drawer.hotfixPosture.installed.truncated': 'Liste kısaltılmış olabilir',
  'endpointAdmin.drawer.hotfixPosture.installed.col.kbId': 'KB Kimliği',
  'endpointAdmin.drawer.hotfixPosture.installed.col.installedOn': 'Kurulum Tarihi',
  'endpointAdmin.drawer.hotfixPosture.installed.col.description': 'Açıklama',
  'endpointAdmin.drawer.hotfixPosture.pending.title': 'Bekleyen Güncellemeler',
  'endpointAdmin.drawer.hotfixPosture.pending.empty': 'Bekleyen güncelleme yok.',
  'endpointAdmin.drawer.hotfixPosture.pending.truncated': 'Liste kısaltılmış olabilir',
  'endpointAdmin.drawer.hotfixPosture.pending.col.kbIds': 'KB Kimlikleri',
  'endpointAdmin.drawer.hotfixPosture.pending.col.primaryCategory': 'Kategori',
  'endpointAdmin.drawer.hotfixPosture.pending.col.severity': 'Önem',
  'endpointAdmin.drawer.hotfixPosture.byCategory.title': 'Kategori Dağılımı (Tam Sayım)',
  'endpointAdmin.drawer.hotfixPosture.health.title': 'Ajan Sağlığı',
  'endpointAdmin.drawer.hotfixPosture.health.unknown': 'Bilinmiyor',
  'endpointAdmin.drawer.hotfixPosture.health.enabled': 'Açık',
  'endpointAdmin.drawer.hotfixPosture.health.disabled': 'Kapalı',
  'endpointAdmin.drawer.hotfixPosture.health.wua': 'Windows Update servisi',
  'endpointAdmin.drawer.hotfixPosture.health.bits': 'BITS servisi',
  'endpointAdmin.drawer.hotfixPosture.health.lastDetect': 'Son algılama',
  'endpointAdmin.drawer.hotfixPosture.health.lastInstall': 'Son kurulum',
  'endpointAdmin.drawer.hotfixPosture.health.autoUpdatePolicy': 'AU politikası etkin',
  'endpointAdmin.drawer.hotfixPosture.health.autoUpdateEffective': 'AU etkin (servis dahil)',
  'endpointAdmin.drawer.hotfixPosture.health.notificationLevel': 'AUOptions seviyesi',
  'endpointAdmin.drawer.hotfixPosture.health.notificationLevel.unrecognized': 'tanımlanmamış',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.1': 'İndirmeden önce bildir',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.2': 'Kurmadan önce bildir',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.3': 'Otomatik indir, kurulum için bildir',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.4': 'Otomatik indir ve kurulum planla',
  'endpointAdmin.drawer.hotfixPosture.probeErrors.title': 'Probe Hataları',
  'endpointAdmin.drawer.hotfixPosture.history.title': 'Geçmiş Anlık Görüntüler',
  'endpointAdmin.drawer.hotfixPosture.history.empty': 'Henüz geçmiş kayıt bulunamadı.',
  'endpointAdmin.drawer.hotfixPosture.history.col.collectedAt': 'Tarih',
  'endpointAdmin.drawer.hotfixPosture.history.col.installedCount': 'Kurulu',
  'endpointAdmin.drawer.hotfixPosture.history.col.pendingTotal': 'Bekleyen',
  'endpointAdmin.drawer.hotfixPosture.history.col.probeErrors': 'Hata',
  'endpointAdmin.drawer.hotfixPosture.history.col.flags': 'Bayraklar',
  'endpointAdmin.drawer.hotfixPosture.history.stored': 'saklı',
  'endpointAdmin.drawer.hotfixPosture.history.storedAria':
    'persisted child row count (truncation gap)',
  'endpointAdmin.drawer.hotfixPosture.history.flag.unsupported': 'desteklenmiyor',
  'endpointAdmin.drawer.hotfixPosture.history.flag.incomplete': 'eksik',
  'endpointAdmin.drawer.hotfixPosture.history.flag.truncatedInstalled':
    'kurulu listesi kısaltılmış',
  'endpointAdmin.drawer.hotfixPosture.history.flag.truncatedPending':
    'bekleyen listesi kısaltılmış',
  // AG-038 Agent Tanılaması tab — read-only diagnostics snapshot
  'endpointAdmin.drawer.diagnostics.title': 'Agent Tanılaması',
  'endpointAdmin.drawer.diagnostics.subtitle':
    'Ajanın en son self-diagnostics anlık durumu (yalnızca okuma).',
  'endpointAdmin.drawer.diagnostics.loading': 'Tanılama bilgisi yükleniyor…',
  'endpointAdmin.drawer.diagnostics.error': 'Tanılama bilgisi alınamadı.',
  'endpointAdmin.drawer.diagnostics.forbidden':
    'Tanılama bilgisini görüntüleme yetkiniz yok (endpoint-admin / can_view).',
  'endpointAdmin.drawer.diagnostics.empty':
    'Bu cihaz için tanılama anlık görünümü henüz yok. Ajanı tetiklemek için İşlemler tab → "Envanteri Şimdi Topla" (`includeDiagnostics:true` payload bit\'i ile) komutu gönderin.',
  'endpointAdmin.drawer.diagnostics.unsupported':
    'Agent self-diagnostics bu çalışma zamanında desteklenmiyor (Windows dışı runtime).',
  'endpointAdmin.drawer.diagnostics.incomplete':
    'Ajan kanıtı eksik — self-diagnostics probe tamamlanamadı. Bağlantı sinyalleri güvenilir değildir; aşağıdaki probe hataları nedeni gösterir.',
  'endpointAdmin.drawer.diagnostics.staleArg':
    'Bu görünüm farklı bir cihaza ait önceki sonuçtan kalmış. Lütfen yeniden açın.',
  'endpointAdmin.drawer.diagnostics.meta.heading': 'Ajan Üst Verisi',
  'endpointAdmin.drawer.diagnostics.meta.agentVersion': 'Ajan Sürümü',
  'endpointAdmin.drawer.diagnostics.meta.configHash': 'Yapılandırma Özeti',
  'endpointAdmin.drawer.diagnostics.meta.collectedAt': 'Toplama Zamanı',
  'endpointAdmin.drawer.diagnostics.meta.probeDuration': 'Probe Süresi',
  'endpointAdmin.drawer.diagnostics.connectivity.heading': 'Bağlantı Sinyalleri',
  'endpointAdmin.drawer.diagnostics.connectivity.lastPollLatency': 'Son Poll Gecikmesi',
  'endpointAdmin.drawer.diagnostics.connectivity.lastPollLatencyUnit': 'ms',
  'endpointAdmin.drawer.diagnostics.connectivity.dns': 'Backend DNS',
  'endpointAdmin.drawer.diagnostics.connectivity.tls': 'Backend TLS',
  'endpointAdmin.drawer.diagnostics.badge.reachable': 'Erişilebilir',
  'endpointAdmin.drawer.diagnostics.badge.unreachable': 'Erişilemiyor',
  'endpointAdmin.drawer.diagnostics.badge.valid': 'Geçerli',
  'endpointAdmin.drawer.diagnostics.badge.invalid': 'Geçersiz',
  'endpointAdmin.drawer.diagnostics.badge.unknown': 'Bilinmiyor',
  'endpointAdmin.drawer.diagnostics.lastError.heading': 'Son Hata',
  'endpointAdmin.drawer.diagnostics.lastError.occurredAt': 'Hata Zamanı',
  'endpointAdmin.drawer.diagnostics.lastError.code': 'Hata Kodu',
  'endpointAdmin.drawer.diagnostics.lastError.summary': 'Özet',
  'endpointAdmin.drawer.diagnostics.probeErrors.heading': 'Probe Hataları',
  'endpointAdmin.drawer.diagnostics.probeErrors.empty': 'Probe sırasında hata kaydedilmedi.',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.code': 'Kod',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.summary': 'Özet',
  // AG-039 Hizmetler tab — read-only critical services inventory
  'endpointAdmin.drawer.services.title': 'Kritik Hizmetler',
  'endpointAdmin.drawer.services.subtitle':
    'Ajanın en son taradığı 6 kritik Windows hizmetinin anlık durumu (yalnızca okuma).',
  'endpointAdmin.drawer.services.loading': 'Hizmet bilgisi yükleniyor…',
  'endpointAdmin.drawer.services.error': 'Hizmet bilgisi alınamadı.',
  'endpointAdmin.drawer.services.forbidden':
    'Hizmet bilgisini görüntüleme yetkiniz yok (endpoint-admin / can_view).',
  'endpointAdmin.drawer.services.empty':
    'Bu cihaz için hizmet anlık görünümü henüz yok. Ajanı tetiklemek için İşlemler tab → "Envanteri Şimdi Topla" (`includeServices:true` payload bit\'i ile) komutu gönderin.',
  'endpointAdmin.drawer.services.unsupported':
    'Hizmet envanteri bu çalışma zamanında desteklenmiyor (Windows dışı runtime).',
  'endpointAdmin.drawer.services.incomplete':
    'Ajan kanıtı eksik — hizmet taraması tamamlanamadı. Aşağıdaki tablo gizli; probe hataları nedeni gösterir.',
  'endpointAdmin.drawer.services.staleArg':
    'Bu görünüm farklı bir cihaza ait önceki sonuçtan kalmış. Lütfen yeniden açın.',
  'endpointAdmin.drawer.services.meta.heading': 'Tarama Üst Verisi',
  'endpointAdmin.drawer.services.meta.collectedAt': 'Toplama Zamanı',
  'endpointAdmin.drawer.services.meta.probeDuration': 'Tarama Süresi',
  'endpointAdmin.drawer.services.table.heading': 'Hizmet Durumu',
  'endpointAdmin.drawer.services.table.col.name': 'Hizmet',
  'endpointAdmin.drawer.services.table.col.present': 'Kurulu',
  'endpointAdmin.drawer.services.table.col.state': 'Çalışma Durumu',
  'endpointAdmin.drawer.services.table.col.startupMode': 'Başlangıç',
  'endpointAdmin.drawer.services.present.true': 'Evet',
  'endpointAdmin.drawer.services.present.false': 'Hayır',
  'endpointAdmin.drawer.services.present.unknown': '—',
  'endpointAdmin.drawer.services.state.RUNNING': 'Çalışıyor',
  'endpointAdmin.drawer.services.state.STOPPED': 'Durduruldu',
  'endpointAdmin.drawer.services.state.DISABLED': 'Devre Dışı',
  'endpointAdmin.drawer.services.state.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.services.startupMode.AUTO': 'Otomatik',
  'endpointAdmin.drawer.services.startupMode.AUTO_DELAYED': 'Otomatik (gecikmeli)',
  'endpointAdmin.drawer.services.startupMode.MANUAL': 'Manuel',
  'endpointAdmin.drawer.services.startupMode.DISABLED': 'Devre Dışı',
  'endpointAdmin.drawer.services.startupMode.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.services.probeErrors.heading': 'Probe Hataları',
  'endpointAdmin.drawer.services.probeErrors.empty': 'Probe sırasında hata kaydedilmedi.',
  'endpointAdmin.drawer.services.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.services.probeErrors.col.code': 'Kod',
  'endpointAdmin.drawer.services.probeErrors.col.serviceName': 'Hizmet',
  'endpointAdmin.drawer.services.probeErrors.col.summary': 'Özet',
  // AG-040 Başlangıç + Maruziyet tab — read-only startup-exposure snapshot
  'endpointAdmin.drawer.startupExposure.title': 'Başlangıç + Maruziyet',
  'endpointAdmin.drawer.startupExposure.subtitle':
    'Ajanın en son taradığı 10-yuvalı startup autorun listesi + RDP / Windows Firewall event-log maruziyet özeti (yalnızca okuma).',
  'endpointAdmin.drawer.startupExposure.loading': 'Maruziyet bilgisi yükleniyor…',
  'endpointAdmin.drawer.startupExposure.error': 'Maruziyet bilgisi alınamadı.',
  'endpointAdmin.drawer.startupExposure.forbidden':
    'Maruziyet bilgisini görüntüleme yetkiniz yok (endpoint-admin / can_view).',
  'endpointAdmin.drawer.startupExposure.empty':
    'Bu cihaz için maruziyet anlık görünümü henüz yok. Ajanı tetiklemek için İşlemler tab → "Envanteri Şimdi Topla" (`includeStartupExposure:true` payload bit\'i ile) komutu gönderin.',
  'endpointAdmin.drawer.startupExposure.unsupported':
    'Bu çalışma zamanında desteklenmiyor (Windows dışı runtime).',
  'endpointAdmin.drawer.startupExposure.incomplete':
    'Ajan kanıtı eksik — startup-exposure taraması tamamlanamadı. Aşağıdaki tablo gizli; probe hataları nedeni gösterir.',
  'endpointAdmin.drawer.startupExposure.redactionBanner':
    'Bazı başlangıç girdilerinin adı yasaklı değer örüntüsü (yol / yürütülebilir uzantı / GUID / SID) nedeniyle gizlendi — aşağıdaki probe hatalarına bakın. Tarama başarılı; görünen satırlar policy’den geçmiş, gözlemlenmiş girdilerdir.',
  'endpointAdmin.drawer.startupExposure.staleArg':
    'Bu görünüm farklı bir cihaza ait önceki sonuçtan kalmış. Lütfen yeniden açın.',
  'endpointAdmin.drawer.startupExposure.meta.heading': 'Tarama Üst Verisi',
  'endpointAdmin.drawer.startupExposure.meta.collectedAt': 'Toplama Zamanı',
  'endpointAdmin.drawer.startupExposure.meta.probeDuration': 'Tarama Süresi',
  'endpointAdmin.drawer.startupExposure.exposure.heading': 'Maruziyet Özeti',
  'endpointAdmin.drawer.startupExposure.exposure.rdp': 'Uzak Masaüstü (RDP)',
  'endpointAdmin.drawer.startupExposure.exposure.firewallEventLog': 'Firewall Olay Kaydı',
  'endpointAdmin.drawer.startupExposure.badge.enabled': 'Açık',
  'endpointAdmin.drawer.startupExposure.badge.disabled': 'Kapalı',
  'endpointAdmin.drawer.startupExposure.badge.unknown': 'Bilinmiyor',
  'endpointAdmin.drawer.startupExposure.table.heading': 'Startup Girdileri',
  'endpointAdmin.drawer.startupExposure.table.empty': 'Startup girdisi yok.',
  'endpointAdmin.drawer.startupExposure.table.col.name': 'Ad',
  'endpointAdmin.drawer.startupExposure.table.col.location': 'Konum',
  'endpointAdmin.drawer.startupExposure.table.col.enabled': 'Aktif',
  'endpointAdmin.drawer.startupExposure.table.col.probeOrigin': 'Kaynak',
  'endpointAdmin.drawer.startupExposure.location.HKLM_RUN': 'HKLM Run',
  'endpointAdmin.drawer.startupExposure.location.HKLM_RUNONCE': 'HKLM RunOnce',
  'endpointAdmin.drawer.startupExposure.location.HKLM_WOW6432_RUN': 'HKLM WOW64 Run',
  'endpointAdmin.drawer.startupExposure.location.HKCU_RUN': 'HKCU Run',
  'endpointAdmin.drawer.startupExposure.location.HKCU_RUNONCE': 'HKCU RunOnce',
  'endpointAdmin.drawer.startupExposure.location.STARTUP_FOLDER_COMMON': 'Ortak Startup Klasörü',
  'endpointAdmin.drawer.startupExposure.location.STARTUP_FOLDER_USER': 'Kullanıcı Startup Klasörü',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:ROOT': 'Görev Zamanlayıcı (Kök)',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:MICROSOFT_WINDOWS':
    'Görev Zamanlayıcı (MS Windows)',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:CUSTOM': 'Görev Zamanlayıcı (Özel)',
  'endpointAdmin.drawer.startupExposure.probeOrigin.REGISTRY': 'Kayıt Defteri',
  'endpointAdmin.drawer.startupExposure.probeOrigin.SCHEDULED_TASK': 'Görev Zamanlayıcı',
  'endpointAdmin.drawer.startupExposure.enabled.true': 'Evet',
  'endpointAdmin.drawer.startupExposure.enabled.false': 'Hayır',
  'endpointAdmin.drawer.startupExposure.enabled.unknown': '—',
  'endpointAdmin.drawer.startupExposure.probeErrors.heading': 'Probe Hataları',
  'endpointAdmin.drawer.startupExposure.probeErrors.empty': 'Probe sırasında hata kaydedilmedi.',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.code': 'Kod',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.source': 'Kaynak',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.summary': 'Özet',
  // AG-041 — Application Control (WDAC + AppLocker) tab
  'endpointAdmin.drawer.appControl.loading': 'Uygulama kontrolü bilgisi yükleniyor…',
  'endpointAdmin.drawer.appControl.error': 'Uygulama kontrolü bilgisi alınamadı.',
  'endpointAdmin.drawer.appControl.forbidden': 'Uygulama kontrolü için yetkiniz yok.',
  'endpointAdmin.drawer.appControl.empty':
    'Bu cihaz için henüz uygulama kontrolü taraması yapılmadı.',
  'endpointAdmin.drawer.appControl.emptyHint':
    'Bu sekmeyi doldurmak için "İşlemler" sekmesinden COLLECT_INVENTORY komutunu (includeAppControl:true) tetikleyin.',
  'endpointAdmin.drawer.appControl.staleWarning':
    'Görüntülenen anlık görüntü başka bir cihaza ait — kapatıp tekrar açın.',
  'endpointAdmin.drawer.appControl.failClosed.notice':
    'Tarama eksik veya cihaz desteklenmiyor; aşağıdaki probe hataları kanıtsal kalır.',
  'endpointAdmin.drawer.appControl.meta.collectedAt': 'Toplama Zamanı',
  'endpointAdmin.drawer.appControl.meta.probeDurationMs': 'Tarama Süresi',
  'endpointAdmin.drawer.appControl.wdac.title': 'WDAC (Windows Defender Application Control)',
  'endpointAdmin.drawer.appControl.wdac.mode.OFF': 'Kapalı',
  'endpointAdmin.drawer.appControl.wdac.mode.AUDIT': 'Denetim',
  'endpointAdmin.drawer.appControl.wdac.mode.ENFORCE': 'Zorunlu',
  'endpointAdmin.drawer.appControl.wdac.mode.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.appControl.wdac.bootEnforcement': 'Boot Enforcement',
  'endpointAdmin.drawer.appControl.wdac.cipPolicyCount': 'Aktif CIP Politika Sayısı',
  'endpointAdmin.drawer.appControl.wdac.legacySipolicy': 'Eski SIPolicy.p7b',
  'endpointAdmin.drawer.appControl.wdac.multiPolicyMode': 'Çoklu-politika Modu',
  'endpointAdmin.drawer.appControl.appLocker.title': 'AppLocker',
  'endpointAdmin.drawer.appControl.appLocker.mode.NOT_CONFIGURED': 'Tanımsız',
  'endpointAdmin.drawer.appControl.appLocker.mode.AUDIT_ONLY': 'Yalnızca Denetim',
  'endpointAdmin.drawer.appControl.appLocker.mode.ENFORCE': 'Zorunlu',
  'endpointAdmin.drawer.appControl.appLocker.mode.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.state': 'AppIDSvc Durumu',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startup': 'AppIDSvc Başlatma',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.present': 'AppIDSvc Mevcut',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.RUNNING': 'Çalışıyor',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.STOPPED': 'Durduruldu',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.DISABLED': 'Devre Dışı',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.AUTO': 'Otomatik',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.AUTO_DELAYED':
    'Otomatik (Gecikmeli)',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.MANUAL': 'Manuel',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.DISABLED': 'Devre Dışı',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.UNKNOWN': 'Bilinmiyor',
  'endpointAdmin.drawer.appControl.bool.true': 'Evet',
  'endpointAdmin.drawer.appControl.bool.false': 'Hayır',
  'endpointAdmin.drawer.appControl.bool.null': '—',
  'endpointAdmin.drawer.appControl.probeErrors.title': 'Probe Hataları',
  'endpointAdmin.drawer.appControl.probeErrors.col.code': 'Kod',
  'endpointAdmin.drawer.appControl.probeErrors.col.source': 'Kaynak',
  'endpointAdmin.drawer.appControl.probeErrors.col.summary': 'Özet',
  // BE-024 — Software-Inventory Diff tab (Faz 22.5 P2-A)
  'endpointAdmin.drawer.softwareDiff.loading': 'Yazılım değişim bilgisi yükleniyor…',
  'endpointAdmin.drawer.softwareDiff.error': 'Yazılım değişim bilgisi alınamadı.',
  'endpointAdmin.drawer.softwareDiff.forbidden': 'Yazılım değişimleri için yetkiniz yok.',
  'endpointAdmin.drawer.softwareDiff.staleWarning':
    'Görüntülenen değişim bilgisi başka bir cihaza ait — kapatıp tekrar açın.',
  'endpointAdmin.drawer.softwareDiff.status.OK': 'Karşılaştırma yapıldı',
  'endpointAdmin.drawer.softwareDiff.status.NO_CHANGE': 'Değişiklik yok',
  'endpointAdmin.drawer.softwareDiff.status.INSUFFICIENT_HISTORY':
    'Henüz yalnızca tek bir snapshot var (karşılaştırma için yetersiz)',
  'endpointAdmin.drawer.softwareDiff.status.NO_HISTORY':
    'Bu cihazda yazılım envanteri snapshot kaydı yok',
  'endpointAdmin.drawer.softwareDiff.window.from': 'Önceki snapshot',
  'endpointAdmin.drawer.softwareDiff.window.to': 'Son snapshot',
  'endpointAdmin.drawer.softwareDiff.counts.added': 'Eklenen',
  'endpointAdmin.drawer.softwareDiff.counts.removed': 'Kaldırılan',
  'endpointAdmin.drawer.softwareDiff.counts.versionChanged': 'Sürüm değişen',
  'endpointAdmin.drawer.softwareDiff.added.title': 'Yeni Eklenen Yazılımlar',
  'endpointAdmin.drawer.softwareDiff.removed.title': 'Kaldırılan Yazılımlar',
  'endpointAdmin.drawer.softwareDiff.versionChanged.title': 'Sürüm Değişiklikleri',
  'endpointAdmin.drawer.softwareDiff.col.displayName': 'Ad',
  'endpointAdmin.drawer.softwareDiff.col.publisher': 'Yayıncı',
  'endpointAdmin.drawer.softwareDiff.col.fromVersion': 'Eski Sürüm',
  'endpointAdmin.drawer.softwareDiff.col.toVersion': 'Yeni Sürüm',
  // BE-024b — Outdated-Software Diff tab (Faz 22.5 P2-A slice-3b)
  'endpointAdmin.drawer.outdatedSoftwareDiff.loading':
    'Güncel olmayan yazılım değişim bilgisi yükleniyor…',
  'endpointAdmin.drawer.outdatedSoftwareDiff.error':
    'Güncel olmayan yazılım değişim bilgisi alınamadı.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.forbidden':
    'Güncel olmayan yazılım değişimleri için yetkiniz yok.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.staleWarning':
    'Görüntülenen değişim bilgisi başka bir cihaza ait — kapatıp tekrar açın.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.OK': 'Karşılaştırma yapıldı',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.NO_CHANGE': 'Paket düzeyinde değişiklik yok',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.INSUFFICIENT_HISTORY':
    'Henüz yalnızca tek bir snapshot var (karşılaştırma için yetersiz)',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.NO_HISTORY':
    'Bu cihazda güncel olmayan yazılım snapshot kaydı yok',
  'endpointAdmin.drawer.outdatedSoftwareDiff.window.from': 'Önceki snapshot',
  'endpointAdmin.drawer.outdatedSoftwareDiff.window.to': 'Son snapshot',
  'endpointAdmin.drawer.outdatedSoftwareDiff.truncation.notice':
    '* Snapshot olası kesilme ile alınmıştır (paket listesi tam olmayabilir).',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.added': 'Eklenen',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.removed': 'Kaldırılan',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.versionChanged': 'Yüklenmiş sürüm değişen',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.availableVersionBumped':
    'Yeni sürüm yayınlanan',
  'endpointAdmin.drawer.outdatedSoftwareDiff.added.title': 'Yeni Güncel Olmayan Paketler',
  'endpointAdmin.drawer.outdatedSoftwareDiff.removed.title':
    'Artık Güncel Olmayan Listeden Çıkanlar',
  'endpointAdmin.drawer.outdatedSoftwareDiff.versionChanged.title': 'Yüklü Sürüm Değişiklikleri',
  'endpointAdmin.drawer.outdatedSoftwareDiff.availableVersionBumped.title':
    'Yeni Sürüm Yayınlanan Paketler',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.packageId': 'Paket ID',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.installed': 'Yüklü Sürüm',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.fromInstalled': 'Eski Yüklü Sürüm',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.toInstalled': 'Yeni Yüklü Sürüm',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.fromAvailable': 'Eski Mevcut Sürüm',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.toAvailable': 'Yeni Mevcut Sürüm',
  // BE-025 — Prohibited-Software finding tab (Faz 22.5 P2-A slice-2)
  'endpointAdmin.drawer.prohibitedSoftware.loading': 'Yasaklı yazılım bilgisi yükleniyor…',
  'endpointAdmin.drawer.prohibitedSoftware.error': 'Yasaklı yazılım bilgisi alınamadı.',
  'endpointAdmin.drawer.prohibitedSoftware.forbidden': 'Yasaklı yazılım için yetkiniz yok.',
  'endpointAdmin.drawer.prohibitedSoftware.staleWarning':
    'Görüntülenen bulgu seti başka bir cihaza ait — kapatıp tekrar açın.',
  'endpointAdmin.drawer.prohibitedSoftware.status.OK': 'Değerlendirme yapıldı',
  'endpointAdmin.drawer.prohibitedSoftware.status.NO_EVALUATION':
    'Bu cihazda henüz uygunluk değerlendirmesi yok',
  'endpointAdmin.drawer.prohibitedSoftware.noEvaluation.notice':
    'Cihaz için henüz uygunluk (compliance) değerlendirmesi koşulmadı veya cihaz bu kiracıya ait değil.',
  'endpointAdmin.drawer.prohibitedSoftware.noFindings.notice':
    'Değerlendirme yapıldı, eşleşen yasaklı yazılım bulgusu yok.',
  'endpointAdmin.drawer.prohibitedSoftware.meta.evaluatedAt': 'Değerlendirme Zamanı',
  'endpointAdmin.drawer.prohibitedSoftware.meta.inventorySnapshotId': 'Envanter Snapshot ID',
  'endpointAdmin.drawer.prohibitedSoftware.findings.title': 'Tespit Edilen Yasaklı Yazılımlar',
  'endpointAdmin.drawer.prohibitedSoftware.col.ruleId': 'Kural ID',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchType': 'Eşleşme Tipi',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchMode': 'Eşleşme Modu',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedName': 'Ad',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedPublisher': 'Yayıncı',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedVersion': 'Sürüm',
  // Detay tab
  'endpointAdmin.drawer.detay.hostname': 'Hostname',
  'endpointAdmin.drawer.detay.displayName': 'Görünen Ad',
  'endpointAdmin.drawer.detay.osType': 'İşletim Sistemi',
  'endpointAdmin.drawer.detay.osVersion': 'OS Sürümü',
  'endpointAdmin.drawer.detay.agentVersion': 'Ajan Sürümü',
  'endpointAdmin.drawer.detay.activeUser': 'Aktif Kullanıcı',
  'endpointAdmin.drawer.detay.deviceId': 'Cihaz ID',
  'endpointAdmin.drawer.detay.tenantId': 'Kiracı ID',
  'endpointAdmin.drawer.detay.machineFingerprint': 'Makine Parmak İzi',
  'endpointAdmin.drawer.detay.status': 'Durum',
  'endpointAdmin.drawer.detay.enrolledAt': 'Kayıt Tarihi',
  'endpointAdmin.drawer.detay.lastSeenAt': 'Son Görülme',
  'endpointAdmin.drawer.detay.createdAt': 'Oluşturulma',
  'endpointAdmin.drawer.detay.updatedAt': 'Güncellenme',
  // İşlemler tab
  'endpointAdmin.drawer.islemler.heading.nonDestructive': 'Hızlı İşlemler',
  'endpointAdmin.drawer.islemler.heading.destructive': 'Yetki Gerektiren İşlemler (Çift Onay)',
  'endpointAdmin.drawer.islemler.dualControlNote':
    'Bu işlemler ikinci bir yöneticinin onayını bekler; aynı kullanıcı kendi komutunu onaylayamaz.',
  'endpointAdmin.drawer.islemler.offlineHint': 'Cihaz çevrim dışı; komut gönderilemez.',
  'endpointAdmin.drawer.islemler.button.COLLECT_INVENTORY': 'Envanteri Şimdi Topla',
  'endpointAdmin.drawer.islemler.heading.agentMgmt': 'Ajan Yönetimi',
  'endpointAdmin.drawer.islemler.button.UPDATE_AGENT': 'Ajan Güncelle',
  'endpointAdmin.drawer.islemler.button.RENEW_TPM_CERTIFICATE': 'TPM Sertifikasını Yenile',
  'endpointAdmin.drawer.islemler.agentUpdateSuccess':
    'Ajan güncelleme komutu sıraya alındı (ID: {commandId}).',
  'endpointAdmin.drawer.islemler.tpmRenewalSuccess':
    'TPM/sertifika yenileme komutu gönderildi: {commandId}',
  'endpointAdmin.drawer.islemler.heading.remoteResponse': 'Remote Response',
  'endpointAdmin.drawer.islemler.remoteResponse.open': 'Remote Response Aç',
  'endpointAdmin.drawer.islemler.button.LOCK_USER_LOGIN': 'Kullanıcı Girişi Kilitle',
  'endpointAdmin.drawer.islemler.button.UNLOCK_USER_LOGIN': 'Kullanıcı Girişi Aç',
  'endpointAdmin.drawer.islemler.button.CHANGE_LOCAL_PASSWORD': 'Yerel Parolayı Değiştir',
  'endpointAdmin.drawer.islemler.button.ROTATE_CREDENTIAL': 'Kimlik Bilgisi Döndür',
  'endpointAdmin.drawer.islemler.success': 'Komut sıraya alındı (ID: {commandId})',
  'endpointAdmin.drawer.islemler.successPending':
    'Komut sıraya alındı, ikinci yönetici onayı bekleniyor (ID: {commandId})',
  'endpointAdmin.drawer.islemler.localPassword.oneTimeTitle':
    'Tek kullanımlık yerel parola üretildi',
  'endpointAdmin.drawer.islemler.localPassword.oneTimeHint':
    'Bu parola yalnızca bu ekranda gösterilir. Komut ikinci yönetici onayından sonra ajan tarafından alınır.',
  'endpointAdmin.drawer.islemler.error': 'Komut gönderilemedi.',
  'endpointAdmin.drawer.islemler.error403': 'Bu işlem için yönetici yetkisi gerekiyor.',
  'endpointAdmin.remoteResponse.heading': 'Remote Response',
  'endpointAdmin.remoteResponse.device': 'Cihaz',
  'endpointAdmin.remoteResponse.lock.closed':
    'Kilitli: onay, step-up, consent ve kayıt bekleniyor.',
  'endpointAdmin.remoteResponse.lock.open': 'Açık',
  'endpointAdmin.remoteResponse.gates.heading': 'Gate Durumu',
  'endpointAdmin.remoteResponse.gate.deviceOnline': 'Cihaz çevrim içi',
  'endpointAdmin.remoteResponse.gate.bridgeConnected': 'Bridge bağlı',
  'endpointAdmin.remoteResponse.gate.approvalActive': 'Onay aktif',
  'endpointAdmin.remoteResponse.gate.stepUpVerified': 'Step-up doğrulandı',
  'endpointAdmin.remoteResponse.gate.consentActive': 'Kullanıcı izni aktif',
  'endpointAdmin.remoteResponse.gate.recordingActive': 'Kayıt aktif',
  'endpointAdmin.remoteResponse.gate.ok': 'OK',
  'endpointAdmin.remoteResponse.gate.waiting': 'Bekliyor',
  'endpointAdmin.remoteResponse.mode.heading': 'Mod',
  'endpointAdmin.remoteResponse.mode.operationCatalog': 'Operasyon Kataloğu',
  'endpointAdmin.remoteResponse.mode.approvedScript': 'Onaylı Script',
  'endpointAdmin.remoteResponse.mode.breakGlass': 'Break-glass Terminal',
  'endpointAdmin.remoteResponse.session': 'Oturum',
  'endpointAdmin.remoteResponse.ttl': 'TTL',
  'endpointAdmin.remoteResponse.phase': 'Durum',
  'endpointAdmin.remoteResponse.approvedScript.heading': 'Onaylı Script',
  'endpointAdmin.remoteResponse.approvedScript.script': 'Script',
  'endpointAdmin.remoteResponse.approvedScript.hash': 'SHA-256',
  'endpointAdmin.remoteResponse.terminal.heading': 'Terminal',
  'endpointAdmin.remoteResponse.terminal.input': 'Terminal girişi',
  'endpointAdmin.remoteResponse.terminal.placeholder': 'Gate açıldığında komut girişi etkinleşir.',
  'endpointAdmin.remoteResponse.recording': 'Kayıt',
  'endpointAdmin.remoteResponse.action.run': 'Çalıştır',
  'endpointAdmin.remoteResponse.action.send': 'Gönder',
  'endpointAdmin.remoteResponse.action.fileTransfer': 'Dosya Aktarımı',
  'endpointAdmin.remoteResponse.action.clipboard': 'Pano',
  'endpointAdmin.remoteResponse.transcript.heading': 'Oturum Kaydı',
  'endpointAdmin.remoteResponse.transcript.empty': 'Kayıt yok.',
  'endpointAdmin.remoteResponse.recording.chain': 'Kayıt zinciri',
  'endpointAdmin.remoteResponse.recording.lastEvent': 'Son olay',
  'endpointAdmin.remoteResponse.recording.redaction': 'Redaksiyon',
  // Audit tab
  'endpointAdmin.drawer.audit.empty': 'Bu cihaz için denetim olayı yok.',
  // Inventory tab (WEB-011 — BE-020I read-only software inventory view)
  'endpointAdmin.drawer.inventory.empty':
    'Henüz yazılım envanteri toplanmamış. İşlemler sekmesinden COLLECT_INVENTORY komutu çalıştırarak ilk envanteri tetikleyebilirsiniz.',
  'endpointAdmin.drawer.inventory.loading': 'Envanter yükleniyor…',
  'endpointAdmin.drawer.inventory.error': 'Envanter alınamadı.',
  'endpointAdmin.drawer.inventory.forbidden': 'Bu cihazın envanterini görüntüleme yetkiniz yok.',
  'endpointAdmin.drawer.inventory.appsUnavailable':
    'Bu cihaz için yalnızca özet alındı; uygulama listesi henüz toplanmadı. Detaylı liste için includeSoftware=true ile COLLECT_INVENTORY çalıştırın.',
  'endpointAdmin.drawer.inventory.summary.appCount': 'Uygulama Sayısı',
  'endpointAdmin.drawer.inventory.summary.wingetReady': 'WinGet',
  'endpointAdmin.drawer.inventory.summary.wingetVersion': 'WinGet Sürümü',
  'endpointAdmin.drawer.inventory.summary.appsAvailable': 'Uygulama Listesi',
  'endpointAdmin.drawer.inventory.summary.appsAvailable.yes': 'Var',
  'endpointAdmin.drawer.inventory.summary.appsAvailable.no': 'Yok (yalnızca özet)',
  'endpointAdmin.drawer.inventory.summary.summaryCollectedAt': 'Özet Zamanı',
  'endpointAdmin.drawer.inventory.summary.appsCollectedAt': 'Liste Zamanı',
  'endpointAdmin.drawer.inventory.summary.truncated':
    'Uyarı: uygulama listesi cihaz boyutu sınırına takıldı; bazı satırlar gönderilmedi.',
  'endpointAdmin.drawer.inventory.winget.ready': 'Hazır',
  'endpointAdmin.drawer.inventory.winget.notReady': 'Hazır değil',
  'endpointAdmin.drawer.inventory.winget.unknown': 'Bilinmiyor',
  'endpointAdmin.drawer.inventory.filter.q': 'Uygulama adı ara',
  'endpointAdmin.drawer.inventory.filter.publisher': 'Yayıncı',
  'endpointAdmin.drawer.inventory.filter.installSource': 'Kayıt Kaynağı',
  'endpointAdmin.drawer.inventory.filter.installSource.any': 'Hepsi',
  'endpointAdmin.drawer.inventory.col.displayName': 'Uygulama',
  'endpointAdmin.drawer.inventory.col.displayVersion': 'Sürüm',
  'endpointAdmin.drawer.inventory.col.publisher': 'Yayıncı',
  'endpointAdmin.drawer.inventory.col.installSource': 'Kaynak',
  'endpointAdmin.drawer.inventory.items.empty': 'Filtreyle eşleşen uygulama yok.',
  'endpointAdmin.drawer.inventory.pager.page': 'Sayfa',
  'endpointAdmin.drawer.inventory.pager.total': 'toplam',
  // Compliance tab (WEB-014A — BE-023 compliance state read + force evaluate)
  'endpointAdmin.drawer.compliance.tabLabel': 'Uyum',
  'endpointAdmin.drawer.compliance.loading': 'Uyum durumu yükleniyor…',
  'endpointAdmin.drawer.compliance.error': 'Uyum durumu alınamadı.',
  'endpointAdmin.drawer.compliance.forbidden': 'Bu cihazın uyum durumunu görüntüleme yetkiniz yok.',
  'endpointAdmin.drawer.compliance.empty':
    'Bu cihaz henüz değerlendirilmemiş. Aşağıdaki düğmeyle ilk değerlendirmeyi başlatabilirsiniz.',
  'endpointAdmin.drawer.compliance.evaluatedAt': 'Değerlendirme zamanı',
  'endpointAdmin.drawer.compliance.policyDrift':
    'Politika kümesi değerlendirme sonrası değiştirildi; yeniden değerlendirme önerilir.',
  'endpointAdmin.drawer.compliance.evaluate.cta': 'Yeniden değerlendir',
  'endpointAdmin.drawer.compliance.evaluate.cooldown': 'Bekleyin… ({seconds}s)',
  'endpointAdmin.drawer.compliance.decision.compliant.label': 'Uyumlu',
  'endpointAdmin.drawer.compliance.decision.compliant.aria': 'Cihaz uyumlu durumda',
  'endpointAdmin.drawer.compliance.decision.nonCompliant.label': 'Uyumsuz',
  'endpointAdmin.drawer.compliance.decision.nonCompliant.aria':
    'Cihaz uyumsuz; eksik veya güncel olmayan zorunlu yazılım var',
  'endpointAdmin.drawer.compliance.decision.unauthorized.label': 'Yetkisiz',
  'endpointAdmin.drawer.compliance.decision.unauthorized.aria':
    'Cihazda yasaklı yazılım tespit edildi',
  'endpointAdmin.drawer.compliance.decision.unknown.label': 'Bilinmiyor',
  'endpointAdmin.drawer.compliance.decision.unknown.aria': 'Telemetri yetersiz; karar verilemiyor',
  'endpointAdmin.drawer.compliance.staleness.heading': 'Envanter güncelliği',
  'endpointAdmin.drawer.compliance.staleness.soft':
    'Envanter 24–72 saat eski. Doğruluk azalmış olabilir.',
  'endpointAdmin.drawer.compliance.staleness.hard':
    'Envanter 72+ saat eski; karar güvenilir değil. Yeniden değerlendirme önerilir.',
  'endpointAdmin.drawer.compliance.staleness.unavailable': 'Envanter henüz toplanmadı.',
  'endpointAdmin.drawer.compliance.staleness.stream.summary': 'Özet',
  'endpointAdmin.drawer.compliance.staleness.stream.apps': 'Uygulama listesi',
  'endpointAdmin.drawer.compliance.staleness.stream.wingetEgress': 'WinGet egress',
  'endpointAdmin.drawer.compliance.staleness.stream.fresh': 'Taze (<24s)',
  'endpointAdmin.drawer.compliance.staleness.stream.soft': 'Eski (24–72s)',
  'endpointAdmin.drawer.compliance.staleness.stream.hard': 'Çok eski (>72s)',
  'endpointAdmin.drawer.compliance.staleness.stream.unavailable': 'Toplanmadı',
  'endpointAdmin.drawer.compliance.reasons.heading': 'Sebepler',
  'endpointAdmin.drawer.compliance.reasons.blocking': 'Engelleyen',
  'endpointAdmin.drawer.compliance.reasons.warnings': 'Uyarılar',
  'endpointAdmin.drawer.compliance.reason.missing_required_app': 'Zorunlu uygulama yüklü değil',
  'endpointAdmin.drawer.compliance.reason.outdated_required_app':
    'Zorunlu uygulama sürümü yetersiz',
  'endpointAdmin.drawer.compliance.reason.forbidden_app_installed':
    'Yasaklı uygulama tespit edildi',
  'endpointAdmin.drawer.compliance.reason.inventory_missing': 'Envanter alınmamış',
  'endpointAdmin.drawer.compliance.reason.inventory_unsupported': 'Cihazda envanter desteği yok',
  'endpointAdmin.drawer.compliance.reason.apps_unavailable': 'Uygulama listesi henüz alınmadı',
  'endpointAdmin.drawer.compliance.reason.inventory_stale_hard': 'Envanter çok eski',
  'endpointAdmin.drawer.compliance.reason.inventory_stale_soft': 'Envanter eski',
  'endpointAdmin.drawer.compliance.reason.inventory_truncated': 'Envanter kesildi',
  'endpointAdmin.drawer.compliance.reason.version_compare_unsupported':
    'Sürüm karşılaştırması yapılamadı',
  'endpointAdmin.drawer.compliance.reason.detection_rule_unsupported':
    'Tespit kuralı desteklenmiyor',
  'endpointAdmin.drawer.compliance.reason.policy_catalog_item_unavailable':
    'Politika hedefi katalogda yok',
  'endpointAdmin.drawer.compliance.reason.policy_empty': 'Bu kiracıda politika tanımlı değil',
  'endpointAdmin.drawer.compliance.reason.winget_egress_missing': 'WinGet egress kanıtı yok',
  'endpointAdmin.drawer.compliance.reason.winget_egress_unsupported':
    'WinGet egress desteklenmiyor',
  'endpointAdmin.drawer.compliance.reason.winget_egress_schema_unsupported':
    'WinGet egress şeması uyumsuz',
  'endpointAdmin.drawer.compliance.reason.winget_egress_partial': 'WinGet egress kısmen başarılı',
  'endpointAdmin.drawer.compliance.reason.winget_source_list_warning':
    'WinGet kaynak listesi uyarısı',
  'endpointAdmin.drawer.compliance.toast.evaluated': 'Yeni değerlendirme tamamlandı.',
  'endpointAdmin.drawer.compliance.toast.locked':
    'Şu anda başka bir değerlendirme sürüyor; 5 saniye içinde tekrar deneyin.',
  'endpointAdmin.drawer.compliance.toast.forbidden': 'Bu eylem için yönetici yetkisi gerekiyor.',
  'endpointAdmin.drawer.compliance.toast.deviceMissing': 'Cihaz bulunamadı.',
  'endpointAdmin.drawer.compliance.toast.error': 'Değerlendirme başarısız oldu.',
  // WEB-014B — Compliance history accordion (per-device evaluation log)
  'endpointAdmin.drawer.compliance.history.heading': 'Değerlendirme geçmişi',
  'endpointAdmin.drawer.compliance.history.loading': 'Geçmiş yükleniyor…',
  'endpointAdmin.drawer.compliance.history.empty': 'Geçmiş kaydı henüz yok.',
  'endpointAdmin.drawer.compliance.history.error':
    'Geçmiş yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.drawer.compliance.history.forbidden': 'Geçmiş için yönetici yetkisi gerekiyor.',
  'endpointAdmin.drawer.compliance.history.drift': 'Politika değişti',
  'endpointAdmin.drawer.compliance.history.paginationAria': 'Geçmiş sayfalama',
  'endpointAdmin.drawer.compliance.history.prev': 'Önceki',
  'endpointAdmin.drawer.compliance.history.next': 'Sonraki',
  'endpointAdmin.drawer.compliance.history.pageIndicator':
    '{page} / {totalPages} sayfa · {totalElements} kayıt',
  // WEB-014B — Cross-device compliance list page
  'endpointAdmin.compliance.list.title': 'Uyum Genel Bakış',
  'endpointAdmin.compliance.list.subtitle':
    'Cihaz başına en son uyum değerlendirmesi. Bir satıra tıklayarak detay panelini açabilirsiniz.',
  'endpointAdmin.compliance.list.filter.decision': 'Karar:',
  'endpointAdmin.compliance.list.filter.decisionAll': 'Tümü',
  'endpointAdmin.compliance.list.col.hostname': 'Hostname',
  'endpointAdmin.compliance.list.col.decision': 'Karar',
  'endpointAdmin.compliance.list.col.evaluatedAt': 'Değerlendirme zamanı',
  'endpointAdmin.compliance.list.col.worstStaleness': 'Bayatlık',
  'endpointAdmin.compliance.list.col.policyDrift': 'Politika değişimi',
  'endpointAdmin.compliance.list.loading': 'Cihaz listesi yükleniyor…',
  'endpointAdmin.compliance.list.empty': 'Henüz uyum kaydı bulunmuyor.',
  'endpointAdmin.compliance.list.forbidden': 'Uyum listesi için yönetici yetkisi gerekiyor.',
  'endpointAdmin.compliance.list.error': 'Liste yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.compliance.list.policyDriftBadge': 'Drift',
  'endpointAdmin.compliance.list.rowAria': '{hostname} için detayları aç',
  'endpointAdmin.compliance.list.paginationAria': 'Uyum listesi sayfalama',
  'endpointAdmin.compliance.list.prev': 'Önceki',
  'endpointAdmin.compliance.list.next': 'Sonraki',
  'endpointAdmin.compliance.list.pageIndicator':
    '{page} / {totalPages} sayfa · {totalElements} cihaz',
  // Faz 22.7 D3 — Compliance Gap Mart explorer
  'endpointAdmin.complianceGap.title': 'Uyum Boşlukları',
  'endpointAdmin.complianceGap.subtitle':
    'Snapshot çeşitleri üzerinden cross-snapshot boşluk haritası — RDP açık ve bekleyen güvenlik güncellemeleri.',
  'endpointAdmin.complianceGap.filter.gapTypes': 'Boşluk türleri:',
  'endpointAdmin.complianceGap.filter.gapType.rdp_enabled': 'RDP açık',
  'endpointAdmin.complianceGap.filter.gapType.pending_security_updates':
    'Bekleyen güvenlik güncellemeleri',
  'endpointAdmin.complianceGap.filter.freshnessWindow': 'Tazelik penceresi:',
  'endpointAdmin.complianceGap.filter.freshnessWindow.7d': '7 gün',
  'endpointAdmin.complianceGap.filter.freshnessWindow.30d': '30 gün',
  'endpointAdmin.complianceGap.filter.freshnessWindow.90d': '90 gün',
  'endpointAdmin.complianceGap.filter.freshnessWindow.366d': '1 yıl (maks.)',
  'endpointAdmin.complianceGap.col.hostname': 'Hostname',
  'endpointAdmin.complianceGap.col.gapCount': 'Boşluk sayısı',
  'endpointAdmin.complianceGap.col.gaps': 'Boşluk türleri',
  'endpointAdmin.complianceGap.col.gapStrength': 'Güven',
  'endpointAdmin.complianceGap.col.lastSeen': 'Son görülme',
  'endpointAdmin.complianceGap.strength.strong': 'Güçlü (taze)',
  'endpointAdmin.complianceGap.strength.weak': 'Zayıf (eski snapshot)',
  'endpointAdmin.complianceGap.empty':
    'Bu filtrelerle hiçbir cihazda boşluk yok. "Yalnız gözlenen cihazlar" — tazelik penceresinde snapshot yoksa cihaz görüntülenmez.',
  'endpointAdmin.complianceGap.loading': 'Boşluk haritası yükleniyor…',
  'endpointAdmin.complianceGap.forbidden':
    'Uyum boşlukları için yönetici (VIEWER) yetkisi gerekiyor.',
  'endpointAdmin.complianceGap.error':
    'Boşluk haritası yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.complianceGap.filterEcho.computedAt': 'Hesaplanma:',
  'endpointAdmin.complianceGap.filterEcho.window': 'Tazelik:',
  'endpointAdmin.complianceGap.filterEcho.gapTypes': 'Aranan boşluklar:',
  'endpointAdmin.complianceGap.rowAria': '{hostname} için detayları aç',
  'endpointAdmin.complianceGap.paginationAria': 'Boşluk listesi sayfalama',
  'endpointAdmin.complianceGap.prev': 'Önceki',
  'endpointAdmin.complianceGap.next': 'Sonraki',
  'endpointAdmin.complianceGap.pageIndicator': '{page} / {totalPages} sayfa · {total} cihaz',
  // WEB-014C — Compliance policy CRUD
  'endpointAdmin.compliance.policies.title': 'Uyum Politikaları',
  'endpointAdmin.compliance.policies.subtitle':
    'Katalog kalemleri için GEREKLİ / İZİNLİ / YASAK politika tanımları. Politika yokken davranış İZİNLİ olarak kabul edilir.',
  'endpointAdmin.compliance.policies.createButton': '+ Yeni Politika',
  'endpointAdmin.compliance.policies.editButton': 'Düzenle',
  'endpointAdmin.compliance.policies.deleteButton': 'Sil',
  'endpointAdmin.compliance.policies.manageDeniedTooltip':
    'Bu işlem için yönetici (MANAGE) yetkisi gerekiyor.',
  'endpointAdmin.compliance.policies.loading': 'Politikalar yükleniyor…',
  'endpointAdmin.compliance.policies.empty': 'Henüz politika tanımı yok.',
  'endpointAdmin.compliance.policies.forbidden':
    'Politika listesi için yönetici yetkisi gerekiyor.',
  'endpointAdmin.compliance.policies.error':
    'Politikalar yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.compliance.policies.col.catalogItemKey': 'Katalog Anahtarı',
  'endpointAdmin.compliance.policies.col.displayName': 'Uygulama',
  'endpointAdmin.compliance.policies.col.enforcement': 'Politika',
  'endpointAdmin.compliance.policies.col.enabled': 'Aktif',
  'endpointAdmin.compliance.policies.col.lastUpdated': 'Son Güncelleme',
  'endpointAdmin.compliance.policies.col.actions': 'İşlemler',
  'endpointAdmin.compliance.policies.enforcement.required': 'GEREKLİ',
  'endpointAdmin.compliance.policies.enforcement.allowed': 'İZİNLİ',
  'endpointAdmin.compliance.policies.enforcement.forbidden': 'YASAK',
  'endpointAdmin.compliance.policies.enabled.yes': 'Evet',
  'endpointAdmin.compliance.policies.enabled.no': 'Hayır',
  'endpointAdmin.compliance.policies.paginationAria': 'Politika listesi sayfalama',
  'endpointAdmin.compliance.policies.prev': 'Önceki',
  'endpointAdmin.compliance.policies.next': 'Sonraki',
  'endpointAdmin.compliance.policies.pageIndicator':
    '{page} / {totalPages} sayfa · {totalElements} politika',
  // Create dialog
  'endpointAdmin.compliance.policies.createDialog.title': 'Yeni Uyum Politikası',
  'endpointAdmin.compliance.policies.createDialog.catalogLabel': 'Katalog Kalemi',
  'endpointAdmin.compliance.policies.createDialog.catalogPlaceholder': '— Seçin —',
  'endpointAdmin.compliance.policies.createDialog.catalogLoading': 'Katalog yükleniyor…',
  'endpointAdmin.compliance.policies.createDialog.enforcementLabel': 'Uygulama Modu',
  'endpointAdmin.compliance.policies.createDialog.enabledLabel':
    'Aktif (değerlendiriciye dahil et)',
  'endpointAdmin.compliance.policies.createDialog.save': 'Kaydet',
  'endpointAdmin.compliance.policies.createDialog.saving': 'Kaydediliyor…',
  'endpointAdmin.compliance.policies.createDialog.cancel': 'İptal',
  // Edit dialog
  'endpointAdmin.compliance.policies.editDialog.title': 'Politikayı Düzenle',
  'endpointAdmin.compliance.policies.editDialog.catalogLabel': 'Katalog Kalemi (değiştirilemez)',
  'endpointAdmin.compliance.policies.editDialog.enforcementLabel': 'Uygulama Modu',
  'endpointAdmin.compliance.policies.editDialog.enabledLabel': 'Aktif (değerlendiriciye dahil et)',
  'endpointAdmin.compliance.policies.editDialog.save': 'Güncelle',
  'endpointAdmin.compliance.policies.editDialog.saving': 'Güncelleniyor…',
  'endpointAdmin.compliance.policies.editDialog.cancel': 'İptal',
  // Delete confirm
  'endpointAdmin.compliance.policies.deleteDialog.title': 'Politikayı Sil',
  'endpointAdmin.compliance.policies.deleteDialog.body':
    '{catalog} için tanımlanan politikayı silmek istediğinize emin misiniz? Politika kaydı geri alınamaz.',
  'endpointAdmin.compliance.policies.deleteDialog.softDisableHint':
    'Geçici devre dışı bırakmak için "Düzenle" üzerinden Aktif kutusunu kapatabilirsiniz.',
  'endpointAdmin.compliance.policies.deleteDialog.confirm': 'Sil',
  'endpointAdmin.compliance.policies.deleteDialog.deleting': 'Siliniyor…',
  'endpointAdmin.compliance.policies.deleteDialog.cancel': 'İptal',
  // Toasts
  'endpointAdmin.compliance.policies.toast.catalogRequired': 'Bir katalog kalemi seçin.',
  'endpointAdmin.compliance.policies.toast.duplicate':
    'Bu katalog kalemi için zaten bir politika var.',
  'endpointAdmin.compliance.policies.toast.forbidden': 'Bu işlem için yönetici yetkisi gerekiyor.',
  'endpointAdmin.compliance.policies.toast.invalid': 'Form doğrulanmadı. Alanları kontrol edin.',
  'endpointAdmin.compliance.policies.toast.conflict':
    'Politika başka bir oturumdan değiştirildi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.compliance.policies.toast.notFound':
    'Politika kaydı bulunamadı. Liste yenilenecek.',
  'endpointAdmin.compliance.policies.toast.createFailed': 'Politika oluşturulamadı.',
  'endpointAdmin.compliance.policies.toast.updateFailed': 'Politika güncellenemedi.',
  'endpointAdmin.compliance.policies.toast.deleteFailed': 'Politika silinemedi.',
  // WEB-014D — Software Catalog tab (per-device installable catalog)
  'endpointAdmin.drawer.softwareCatalog.heading': 'Yüklenebilir Yazılımlar',
  'endpointAdmin.drawer.softwareCatalog.subtitle':
    'Onaylanmış katalog kalemleri. Kurulum öncesi ön kontrol yapılır; engelli durumlarda sebep gösterilir.',
  'endpointAdmin.drawer.softwareCatalog.loading': 'Katalog yükleniyor…',
  'endpointAdmin.drawer.softwareCatalog.error':
    'Katalog yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
  'endpointAdmin.drawer.softwareCatalog.forbidden': 'Bu cihaza yazılım kurma yetkiniz yok.',
  'endpointAdmin.drawer.softwareCatalog.empty': 'Onaylanmış ve aktif katalog kalemi bulunmuyor.',
  'endpointAdmin.drawer.softwareCatalog.col.displayName': 'Uygulama',
  'endpointAdmin.drawer.softwareCatalog.col.publisher': 'Yayıncı',
  'endpointAdmin.drawer.softwareCatalog.col.packageId': 'Paket Kimliği',
  'endpointAdmin.drawer.softwareCatalog.col.riskTier': 'Risk',
  'endpointAdmin.drawer.softwareCatalog.col.actions': 'İşlem',
  'endpointAdmin.drawer.softwareCatalog.kur': 'Kur',
  'endpointAdmin.drawer.softwareCatalog.kur.offlineHint':
    'Cihaz çevrim dışı; kurulum sırada bekletilir ama önerilmez.',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.heading': 'Son Kurulumlar',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.empty':
    'Bu cihazda henüz kurulum yapılmadı.',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.loading': 'Son kurulumlar yükleniyor…',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.app': 'Uygulama',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.decision': 'Ön Kontrol',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.result': 'Sonuç',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.reportedAt': 'Zaman',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.verification': 'Doğrulama',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.detectedVersion':
    'Tespit edilen sürüm: {version}',
  'endpointAdmin.drawer.softwareCatalog.riskTier.LOW': 'Düşük',
  'endpointAdmin.drawer.softwareCatalog.riskTier.MEDIUM': 'Orta',
  'endpointAdmin.drawer.softwareCatalog.riskTier.HIGH': 'Yüksek',
  // Install preflight modal (WEB-014D)
  'endpointAdmin.drawer.install.modal.title': '{name} kurulumu',
  'endpointAdmin.drawer.install.modal.loading': 'Ön kontrol yapılıyor…',
  'endpointAdmin.drawer.install.modal.error': 'Ön kontrol alınamadı. Modali kapatıp tekrar açın.',
  'endpointAdmin.drawer.install.modal.forbidden':
    'Bu işlem için yönetici (MANAGE) yetkisi gerekiyor.',
  'endpointAdmin.drawer.install.modal.notFound':
    'Katalog kalemi bulunamadı veya cihaz erişiminizin dışında.',
  'endpointAdmin.drawer.install.decision.PASS.label': 'GEÇTİ',
  'endpointAdmin.drawer.install.decision.PASS.aria': 'Ön kontrol geçti, kurulum başlatılabilir',
  'endpointAdmin.drawer.install.decision.WARN.label': 'UYARI',
  'endpointAdmin.drawer.install.decision.WARN.aria': 'Ön kontrol uyarıyla geçti, dikkatle başlatın',
  'endpointAdmin.drawer.install.decision.BLOCK.label': 'ENGELLENDİ',
  'endpointAdmin.drawer.install.decision.BLOCK.aria': 'Ön kontrol engellendi, kurulum yapılamaz',
  'endpointAdmin.drawer.install.installedState.INSTALLED': 'Cihazda zaten yüklü',
  'endpointAdmin.drawer.install.installedState.NOT_INSTALLED': 'Cihazda yüklü değil',
  'endpointAdmin.drawer.install.installedState.UNKNOWN': 'Yüklü durumu envanterden teyit edilemedi',
  'endpointAdmin.drawer.install.reasons.heading': 'Sebepler',
  'endpointAdmin.drawer.install.blockingReasons.heading': 'Engelleyen sebepler',
  'endpointAdmin.drawer.install.warnings.heading': 'Uyarılar',
  'endpointAdmin.drawer.install.requirements.heading': 'Gereksinimler',
  'endpointAdmin.drawer.install.evidence.heading': 'Karar kanıtı',
  'endpointAdmin.drawer.install.evidence.inventoryUpdated': 'Envanter güncellendi: {timestamp}',
  'endpointAdmin.drawer.install.evidence.summaryCollected': 'Özet alındı: {timestamp}',
  'endpointAdmin.drawer.install.evidence.appsCollected': 'Uygulama listesi alındı: {timestamp}',
  'endpointAdmin.drawer.install.evidence.wingetEgress':
    'WinGet egress: {timestamp} (şema v{schemaVersion})',
  'endpointAdmin.drawer.install.evidence.catalogRev': 'Katalog sürümü: {rowVersion} ({timestamp})',
  'endpointAdmin.drawer.install.reason.label': 'Kurulum gerekçesi (opsiyonel)',
  'endpointAdmin.drawer.install.reason.placeholder':
    'Bu kurulumun amacını yazın (audit kaydına eklenir).',
  'endpointAdmin.drawer.install.confirm': 'Kurulumu Onayla',
  'endpointAdmin.drawer.install.cancel': 'İptal',
  'endpointAdmin.drawer.install.toast.success': 'Kurulum komutu sıraya alındı (ID: {commandId})',
  'endpointAdmin.drawer.install.toast.blockRecompute':
    'Ön kontrol değişti: katalog veya envanter güncellendiği için kurulum engellendi.',
  'endpointAdmin.drawer.install.toast.validation': 'İstek doğrulanamadı. Alanları kontrol edin.',
  'endpointAdmin.drawer.install.toast.notFound': 'Katalog kalemi bulunamadı; liste yenilenecek.',
  'endpointAdmin.drawer.install.toast.forbidden':
    'Bu işlem için yönetici (MANAGE) yetkisi gerekiyor.',
  'endpointAdmin.drawer.install.toast.error': 'Kurulum başlatılamadı.',
  // Reason code vocabulary (full BE-021A enum mirror, 20 codes)
  'endpointAdmin.drawer.install.reasonCode.already_installed_different_version':
    'Cihazda farklı bir sürüm yüklü.',
  'endpointAdmin.drawer.install.reasonCode.apps_unavailable': 'Uygulama listesi henüz toplanmadı.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_disabled': 'Katalog kalemi devre dışı.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_draft':
    'Katalog kalemi henüz taslak; onaylanmadan kurulum yapılamaz.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_revoked': 'Katalog kalemi geri çekildi.',
  'endpointAdmin.drawer.install.reasonCode.device_decommissioned': 'Cihaz hizmet dışı bırakıldı.',
  'endpointAdmin.drawer.install.reasonCode.device_not_online':
    'Cihaz çevrim dışı; kurulum çevrim içi olmasını bekler.',
  'endpointAdmin.drawer.install.reasonCode.installed_state_unknown':
    'Yüklü durumu envanterden anlaşılamadı.',
  'endpointAdmin.drawer.install.reasonCode.installer_type_not_install_ready':
    'Bu kurulumcu tipi henüz kurulum modunu desteklemiyor.',
  'endpointAdmin.drawer.install.reasonCode.inventory_missing':
    'Envanter henüz toplanmadı; önce envanter toplayın.',
  'endpointAdmin.drawer.install.reasonCode.inventory_stale':
    'Envanter eski; güncellenmesi önerilir.',
  'endpointAdmin.drawer.install.reasonCode.inventory_unsupported':
    'Cihazda envanter toplama desteklenmiyor.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_missing':
    'WinGet egress kanıtı bulunamadı.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_partial': 'WinGet egress kısmen başarılı.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_schema_unsupported':
    'WinGet egress şeması uyumsuz.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_unsupported':
    'WinGet egress desteklenmiyor.',
  'endpointAdmin.drawer.install.reasonCode.winget_fixed_probe_package_mismatch':
    'WinGet sabit prob paketi eşleşmedi.',
  'endpointAdmin.drawer.install.reasonCode.winget_not_ready': 'WinGet cihazda hazır değil.',
  'endpointAdmin.drawer.install.reasonCode.winget_package_query_inconclusive':
    'WinGet paket sorgusu kesin sonuç vermedi.',
  'endpointAdmin.drawer.install.reasonCode.winget_package_query_not_found':
    'WinGet kaynağında paket bulunamadı.',
  'endpointAdmin.drawer.install.reasonCode.winget_source_list_warning':
    'WinGet kaynak listesi uyarı verdi.',
  // Destructive command modal
  'endpointAdmin.modal.title.LOCK_USER_LOGIN': 'Kullanıcı Girişini Kilitle',
  'endpointAdmin.modal.title.UNLOCK_USER_LOGIN': 'Kullanıcı Girişini Aç',
  'endpointAdmin.modal.title.CHANGE_LOCAL_PASSWORD': 'Yerel Parolayı Değiştir',
  'endpointAdmin.modal.title.ROTATE_CREDENTIAL': 'Kimlik Bilgisini Döndür',
  'endpointAdmin.modal.title.UPDATE_AGENT': 'Ajanı Güncelle',
  'endpointAdmin.modal.agentUpdate.note':
    'Onaylı bir sürüm seçin. Güven kararı sürüm onayında verilir; güncelleme paketi sunucu tarafından çözülür (URL/hash/imza UI’dan gönderilmez).',
  'endpointAdmin.modal.agentUpdate.releaseLabel': 'Onaylı sürüm',
  'endpointAdmin.modal.agentUpdate.loading': 'Sürümler yükleniyor…',
  'endpointAdmin.modal.agentUpdate.releasesError': 'Sürümler yüklenemedi.',
  'endpointAdmin.modal.agentUpdate.noReleases': 'Dağıtılabilir (onaylı + etkin) ajan sürümü yok.',
  'endpointAdmin.modal.agentUpdate.tier.TRUSTED_SIGNED': 'Güvenilir imzalı',
  'endpointAdmin.modal.agentUpdate.tier.LAB_ONLY_EVIDENCE': 'Yalnızca laboratuvar',
  'endpointAdmin.modal.agentUpdate.dispatchError': 'Ajan güncelleme komutu gönderilemedi.',
  'endpointAdmin.modal.agentUpdate.capabilityMissing':
    'Bu cihazın son heartbeat kaydı merkezi ajan güncelleme yeteneğini içermiyor. Güvenlik nedeniyle güncelleme komutu gönderilmedi. Cihazı bir kez onarıp yeniden kaydedin; yeni heartbeat sonrasında merkezi güncelleme kullanılabilir.',
  'endpointAdmin.modal.agentUpdate.openRecovery': 'Cihaz onarımını aç',
  'endpointAdmin.modal.agentUpdate.dispatch': 'Güncelle',
  'endpointAdmin.modal.agentUpdate.dispatchDisabledHint':
    'Göndermek için bir sürüm seçin ve gerekçe girin.',
  'endpointAdmin.modal.tpmRenewal.title': 'TPM Sertifikasını Yenile',
  'endpointAdmin.modal.tpmRenewal.note':
    'Yenileme cihazdaki çalışan ajan tarafından LocalSystem bağlamında yapılır. Enrollment tokenı veya PowerShell komutu tarayıcıya gösterilmez.',
  'endpointAdmin.modal.tpmRenewal.reasonLabel': 'Gerekçe',
  'endpointAdmin.modal.tpmRenewal.dispatchError': 'TPM/sertifika yenileme komutu gönderilemedi.',
  'endpointAdmin.modal.tpmRenewal.capabilityMissing':
    'Bu ajan sürümü tarayıcıdan TPM/sertifika yenilemeyi desteklemiyor. Önce onaylı güncel ajan sürümünü yükleyin, yeni heartbeat geldikten sonra tekrar deneyin.',
  'endpointAdmin.modal.tpmRenewal.cancel': 'İptal',
  'endpointAdmin.modal.tpmRenewal.dispatch': 'Yenilemeyi Başlat',
  'endpointAdmin.modal.tpmRenewal.dispatching': 'Gönderiliyor…',
  // platform-web#980 — the agent reports a structured failure reason that the
  // backend keeps through redaction; these render it instead of a bare
  // "Başarısız". Codes come from platform-agent internal/winget.
  'endpointAdmin.drawer.install.failureReason.egress_not_ready':
    'Cihaz paket kaynağına ulaşamadı (ağ/proxy)',
  'endpointAdmin.drawer.install.failureReason.winget_not_installed': 'Cihazda WinGet kurulu değil',
  'endpointAdmin.drawer.install.failureReason.locator_unavailable': 'WinGet konumlandırılamadı',
  'endpointAdmin.drawer.install.failureReason.install_timeout': 'Kurulum zaman aşımına uğradı',
  'endpointAdmin.drawer.install.failureReason.preexisting_version_conflict':
    'Cihazda çakışan bir sürüm zaten kurulu',
  'endpointAdmin.drawer.install.failureReason.provider_unsupported':
    'Paket sağlayıcısı desteklenmiyor',
  'endpointAdmin.drawer.install.failureReason.package_id_missing':
    'Katalog kaydında paket kimliği yok',
  'endpointAdmin.drawer.install.failureReason.detection_rule_invalid':
    'Katalog tespit kuralı geçersiz',
  'endpointAdmin.drawer.install.failureReason.detection_rule_package_id_mismatch':
    'Tespit kuralı paket kimliğiyle uyuşmuyor',
  'endpointAdmin.drawer.install.failureReason.args_policy_preset_unknown':
    'Kurulum argüman profili tanınmıyor',
  'endpointAdmin.drawer.install.failureReason.args_preset_render_failed':
    'Kurulum argümanları üretilemedi',
  'endpointAdmin.drawer.install.failureReason.detection_probe_unwired':
    'Tespit yordamı bu ajan sürümünde yok',
  'endpointAdmin.drawer.install.failureReason.install_runner_unwired':
    'Kurulum yürütücüsü bu ajan sürümünde yok',
  'endpointAdmin.drawer.install.failureReason.post_verify_inconclusive_version_required':
    'Kurulum sonrası sürüm doğrulanamadı',
  'endpointAdmin.drawer.install.failureReason.post_verify_version_predicate_failed':
    'Kurulan sürüm beklenen koşulu karşılamadı',
  'endpointAdmin.drawer.install.failureReason.wingetExit': 'WinGet hata kodu {code}',
  // finalStatus fallbacks — used when the agent reports no finer-grained code.
  'endpointAdmin.drawer.install.failureReason.FAILED_EGRESS': 'Cihaz paket kaynağına ulaşamadı',
  'endpointAdmin.drawer.install.failureReason.FAILED_INSTALL': 'Kurulum başarısız oldu',
  'endpointAdmin.drawer.install.failureReason.FAILED_TIMEOUT': 'Zaman aşımı',
  'endpointAdmin.drawer.install.failureReason.FAILED_VERIFICATION': 'Kurulum doğrulanamadı',
  'endpointAdmin.drawer.install.failureReason.FAILED_INTERNAL': 'Ajan iç hatası',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_PLATFORM':
    'İşletim sistemi desteklenmiyor',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_DETECTION_RULE':
    'Tespit kuralı desteklenmiyor',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_ARGS_POLICY':
    'Argüman politikası desteklenmiyor',
  'endpointAdmin.drawer.install.failureReason.FAILED_PREEXISTING_VERSION_CONFLICT':
    'Çakışan sürüm zaten kurulu',
  // GAP 1 slice 2 — AG-029 release catalog management.
  'endpointAdmin.releases.page.title': 'Ajan Güncelleme Sürümleri',
  'endpointAdmin.releases.page.newButton': 'Yeni Sürüm',
  'endpointAdmin.releases.page.statusFilter': 'Durum:',
  'endpointAdmin.releases.page.error': 'Sürümler yüklenemedi.',
  'endpointAdmin.releases.page.empty': 'Sürüm yok.',
  'endpointAdmin.releases.col.releaseId': 'Sürüm Kimliği',
  'endpointAdmin.releases.col.channel': 'Kanal',
  'endpointAdmin.releases.col.targetVersion': 'Hedef Sürüm',
  'endpointAdmin.releases.col.signingTier': 'İmza Katmanı',
  'endpointAdmin.releases.col.status': 'Durum',
  'endpointAdmin.releases.col.enabled': 'Etkin',
  'endpointAdmin.releases.col.lastUpdatedAt': 'Son Güncelleme',
  'endpointAdmin.releases.col.actions': 'İşlemler',
  'endpointAdmin.releases.tier.TRUSTED_SIGNED': 'Güvenilir imzalı',
  'endpointAdmin.releases.tier.LAB_ONLY_EVIDENCE': 'Yalnızca laboratuvar',
  'endpointAdmin.releases.action.approve': 'Onayla',
  'endpointAdmin.releases.action.revoke': 'İptal Et',
  'endpointAdmin.releases.approve.makerCheckerError':
    'Bu sürümü oluşturan kullanıcı aynı sürümü onaylayamaz (çift onay).',
  'endpointAdmin.releases.approve.error': 'Sürüm onaylanamadı.',
  'endpointAdmin.releases.revoke.title': 'Sürümü İptal Et',
  'endpointAdmin.releases.revoke.reasonLabel': 'İptal gerekçesi (zorunlu)',
  'endpointAdmin.releases.revoke.error': 'Sürüm iptal edilemedi.',
  'endpointAdmin.releases.create.title': 'Yeni Ajan Güncelleme Sürümü',
  'endpointAdmin.releases.create.labWarning':
    'Bu sürüm production-trusted değildir; yalnızca lab/test kanıtı için kullanılmalıdır.',
  'endpointAdmin.releases.create.error': 'Sürüm oluşturulamadı (sunucu doğrulaması).',
  'endpointAdmin.releases.create.validation': 'Lütfen işaretli alanları düzeltin.',
  'endpointAdmin.releases.create.submit': 'Oluştur',
  'endpointAdmin.releases.field.releaseId': 'Sürüm Kimliği',
  'endpointAdmin.releases.field.channel': 'Kanal',
  'endpointAdmin.releases.field.targetVersion': 'Hedef Sürüm',
  'endpointAdmin.releases.field.binaryUrl': 'İkili URL (https)',
  'endpointAdmin.releases.field.manifestUrl': 'Manifest URL',
  'endpointAdmin.releases.field.sha256': 'SHA-256 (64 hex)',
  'endpointAdmin.releases.field.sha512': 'SHA-512 (128 hex, opsiyonel)',
  'endpointAdmin.releases.field.signerThumbprint': 'İmzalayan parmak izi',
  'endpointAdmin.releases.field.signingTier': 'İmza Katmanı',
  'endpointAdmin.releases.field.maxBytes': 'Maksimum ikili boyutu (bayt)',
  'endpointAdmin.releases.field.releaseNotes': 'Sürüm notları',
  // GAP 1 slice 3 — BE-029 approved software bundles.
  'endpointAdmin.bundles.page.title': 'Yazılım Paketleri',
  'endpointAdmin.bundles.page.newButton': 'Yeni Paket',
  'endpointAdmin.bundles.page.statusFilter': 'Durum:',
  'endpointAdmin.bundles.page.error': 'Paketler yüklenemedi.',
  'endpointAdmin.bundles.page.empty': 'Paket yok.',
  'endpointAdmin.bundles.col.bundleId': 'Paket Kimliği',
  'endpointAdmin.bundles.col.displayName': 'Görünen Ad',
  'endpointAdmin.bundles.col.status': 'Durum',
  'endpointAdmin.bundles.col.enabled': 'Etkin',
  'endpointAdmin.bundles.col.lastUpdatedAt': 'Son Güncelleme',
  'endpointAdmin.bundles.col.actions': 'İşlemler',
  'endpointAdmin.bundles.action.approve': 'Onayla',
  'endpointAdmin.bundles.action.revoke': 'İptal Et',
  'endpointAdmin.bundles.approve.makerCheckerError':
    'Bu paketi oluşturan kullanıcı aynı paketi onaylayamaz (çift onay).',
  'endpointAdmin.bundles.approve.error': 'Paket onaylanamadı.',
  'endpointAdmin.bundles.revoke.title': 'Paketi İptal Et',
  'endpointAdmin.bundles.revoke.reasonLabel': 'İptal gerekçesi (zorunlu)',
  'endpointAdmin.bundles.revoke.error': 'Paket iptal edilemedi.',
  'endpointAdmin.bundles.create.title': 'Yeni Yazılım Paketi',
  'endpointAdmin.bundles.create.error': 'Paket oluşturulamadı (sunucu doğrulaması).',
  'endpointAdmin.bundles.create.validation': 'Lütfen işaretli alanları düzeltin.',
  'endpointAdmin.bundles.create.submit': 'Oluştur',
  'endpointAdmin.bundles.field.bundleId': 'Paket Kimliği',
  'endpointAdmin.bundles.field.displayName': 'Görünen Ad',
  'endpointAdmin.bundles.field.description': 'Açıklama',
  'endpointAdmin.bundles.field.catalogItemIds': 'Katalog öğe kimlikleri',
  'endpointAdmin.bundles.field.catalogItemIdsHint': 'virgül/boşluk/satır ile ayırın (en fazla 32)',
  // GAP 1 slice 4 — BE-026 device rollout-ring assignment.
  'endpointAdmin.rollout.section.heading': 'Dağıtım Halkası',
  'endpointAdmin.rollout.section.current': 'Mevcut',
  'endpointAdmin.rollout.section.button': 'Ayarla',
  'endpointAdmin.rollout.section.saved': 'Dağıtım halkası güncellendi.',
  'endpointAdmin.rollout.ring.unassigned': 'Atanmamış',
  'endpointAdmin.rollout.modal.title': 'Dağıtım Halkası Ayarla',
  'endpointAdmin.rollout.modal.submit': 'Kaydet',
  'endpointAdmin.rollout.modal.validation':
    'Etiketler geçersiz (slug, en fazla 32 adet, ≤64 karakter).',
  'endpointAdmin.rollout.modal.error': 'Dağıtım halkası güncellenemedi.',
  'endpointAdmin.rollout.field.ring': 'Halka',
  'endpointAdmin.rollout.field.tags': 'Etiketler',
  'endpointAdmin.rollout.field.tagsHint': 'virgül/boşluk ile ayırın (en fazla 32)',
  // GAP 1 slice 5 — BE-027 device maintenance tokens.
  'endpointAdmin.maint.title': 'Bakım Token’ları',
  'endpointAdmin.maint.section.heading': 'Bakım Token’ları',
  'endpointAdmin.maint.section.button': 'Yönet',
  'endpointAdmin.maint.create.heading': 'Yeni Bakım Token’ı',
  'endpointAdmin.maint.create.submit': 'Token Oluştur',
  'endpointAdmin.maint.create.validation': 'Lütfen gerekçe ve süreyi kontrol edin.',
  'endpointAdmin.maint.create.error': 'Token oluşturulamadı.',
  'endpointAdmin.maint.field.action': 'İşlem',
  'endpointAdmin.maint.field.expiry': 'Geçerlilik süresi',
  'endpointAdmin.maint.field.reason': 'Gerekçe (zorunlu)',
  'endpointAdmin.maint.expiry.15': '15 dakika',
  'endpointAdmin.maint.expiry.60': '1 saat',
  'endpointAdmin.maint.expiry.480': '8 saat',
  'endpointAdmin.maint.expiry.1440': '1 gün',
  'endpointAdmin.maint.expiry.10080': '7 gün',
  'endpointAdmin.maint.uninstallWarning':
    'UNINSTALL_AGENT: bu token ajanın kendini kaldırmasına izin verir.',
  'endpointAdmin.maint.reveal.warning':
    'Bu token yalnızca şimdi gösterilir. Kapatırsanız bir daha erişemezsiniz — şimdi kopyalayıp güvenli saklayın.',
  'endpointAdmin.maint.reveal.copy': 'Kopyala',
  'endpointAdmin.maint.reveal.copied': 'Kopyalandı',
  'endpointAdmin.maint.reveal.expiresAt': 'Geçerlilik bitişi',
  'endpointAdmin.maint.reveal.ack': 'Tamam, kaydettim',
  'endpointAdmin.maint.list.heading': 'Mevcut Token’lar',
  'endpointAdmin.maint.list.empty': 'Token yok.',
  'endpointAdmin.maint.col.action': 'İşlem',
  'endpointAdmin.maint.col.status': 'Durum',
  'endpointAdmin.maint.col.reason': 'Gerekçe',
  'endpointAdmin.maint.col.expiresAt': 'Bitiş',
  'endpointAdmin.maint.action.revoke': 'İptal Et',
  'endpointAdmin.maint.revoke.confirm': 'Onayla',
  'endpointAdmin.maint.revoke.error': 'Token iptal edilemedi.',
  'endpointAdmin.modal.field.username': 'Hedef kullanıcı adı',
  'endpointAdmin.modal.field.usernamePlaceholder': 'Örn. acme\\admin veya admin',
  'endpointAdmin.modal.field.reason': 'Gerekçe (zorunlu, en fazla 512 karakter)',
  'endpointAdmin.modal.field.reasonPlaceholder':
    'Bu komutun amacını açıklayın (audit kaydına eklenecek).',
  'endpointAdmin.modal.submit': 'Komut Gönder',
  'endpointAdmin.modal.cancel': 'İptal',
  'endpointAdmin.modal.requiredField': 'Bu alan zorunludur.',
  'endpointAdmin.modal.reasonTooLong': '512 karakter sınırını aştı.',
  // Device lifecycle (V56) — DECOMMISSION / REACTIVATE.
  'endpointAdmin.lifecycle.section.heading': 'Yaşam Döngüsü',
  'endpointAdmin.lifecycle.section.note':
    'Cihazı pasife almak geri alınabilir: veriler korunur, ajan yeni iş alamaz. Yeniden etkinleştirme geri döndürür.',
  'endpointAdmin.lifecycle.section.done.decommission': 'Cihaz pasife alındı.',
  'endpointAdmin.lifecycle.section.done.reactivate': 'Cihaz yeniden etkinleştirildi.',
  'endpointAdmin.lifecycle.button.decommission': 'Pasif Al',
  'endpointAdmin.lifecycle.button.reactivate': 'Yeniden Etkinleştir',
  'endpointAdmin.lifecycle.modal.title.decommission': 'Cihazı Pasif Al',
  'endpointAdmin.lifecycle.modal.title.reactivate': 'Cihazı Yeniden Etkinleştir',
  'endpointAdmin.lifecycle.modal.warning.decommission':
    'Cihaz pasife alınacak: bekleyen komutlar, bakım jetonları ve açık kaldırma istekleri iptal edilir. Geri alınabilir — veriler silinmez.',
  'endpointAdmin.lifecycle.modal.warning.reactivate':
    'Cihaz yeniden etkinleştirilecek. Çevrimiçi durumu bir sonraki heartbeat ile kazanılır.',
  'endpointAdmin.lifecycle.modal.submit.decommission': 'Pasif Al',
  'endpointAdmin.lifecycle.modal.submit.reactivate': 'Yeniden Etkinleştir',
  'endpointAdmin.lifecycle.modal.error': 'İşlem başarısız oldu. Lütfen tekrar deneyin.',
  // Command status badges
  'endpointAdmin.command.status.QUEUED': 'Sırada',
  'endpointAdmin.command.status.DELIVERED': 'İletildi',
  'endpointAdmin.command.status.ACKED': 'Alındı',
  'endpointAdmin.command.status.RUNNING': 'Çalışıyor',
  'endpointAdmin.command.status.SUCCEEDED': 'Başarılı',
  'endpointAdmin.command.status.FAILED': 'Başarısız',
  'endpointAdmin.command.status.EXPIRED': 'Süresi Doldu',
  'endpointAdmin.command.status.CANCELLED': 'İptal',
  // Install audit result status (mirror CommandResultStatus)
  'endpointAdmin.drawer.install.resultStatus.SUCCEEDED': 'Başarılı',
  'endpointAdmin.drawer.install.resultStatus.FAILED': 'Başarısız',
  'endpointAdmin.drawer.install.resultStatus.PARTIAL': 'Kısmen',
  'endpointAdmin.drawer.install.resultStatus.UNSUPPORTED': 'Desteklenmiyor',
  'endpointAdmin.drawer.install.resultStatus.pending': '—',
  // Install post-verification verdict (BE-028 / platform-backend #347):
  // REGISTRY detection is authoritative (SATISFIED); WINGET confirm-only
  // under Session-0 stays UNKNOWN even when the command SUCCEEDED;
  // UNSATISFIED = expected package absent after a SUCCEEDED install.
  'endpointAdmin.drawer.install.postVerification.SATISFIED': 'Doğrulandı',
  'endpointAdmin.drawer.install.postVerification.UNSATISFIED': 'Doğrulanamadı',
  'endpointAdmin.drawer.install.postVerification.UNKNOWN': 'Belirsiz',
  'endpointAdmin.drawer.install.postVerification.pending': '—',
  'endpointAdmin.drawer.install.postVerification.SATISFIED.aria':
    'Kurulum yetkili (registry) doğrulamasıyla teyit edildi',
  'endpointAdmin.drawer.install.postVerification.UNSATISFIED.aria':
    'Beklenen paket kurulum sonrası tespit edilemedi',
  'endpointAdmin.drawer.install.postVerification.UNKNOWN.aria':
    'Doğrulama kesin değil (yalnızca WinGet teyidi, Session-0)',
  'endpointAdmin.command.approval.NOT_REQUIRED': 'Onay gerekmez',
  'endpointAdmin.command.approval.PENDING': 'Onay bekliyor',
  'endpointAdmin.command.approval.APPROVED': 'Onaylandı',
  'endpointAdmin.command.approval.REJECTED': 'Reddedildi',
  // P0-0 visibility final-mile (Faz 22.5 §0.5 M0): per-command failure reason
  // surfaced in the İşlemler recent-commands list (backend #511 RESULT_REJECTED).
  'endpointAdmin.command.lastError.label': 'Hata sebebi',
  // Path C3 — Endpoint catalog authoring UI (Codex thread 019e8982 iter-2 absorb).
  'endpointAdmin.catalog.page.title': 'Yazılım Kataloğu',
  'endpointAdmin.catalog.page.newButton': 'Yeni Katalog Öğesi',
  'endpointAdmin.catalog.page.statusFilter': 'Durum',
  'endpointAdmin.catalog.page.empty': 'Kataloğa eklenmiş yazılım bulunamadı.',
  'endpointAdmin.catalog.page.error': 'Katalog yüklenemedi.',
  'endpointAdmin.catalog.col.catalogItemId': 'Kimlik',
  'endpointAdmin.catalog.col.displayName': 'Ad',
  'endpointAdmin.catalog.col.provider': 'Sağlayıcı',
  'endpointAdmin.catalog.col.packageId': 'Paket Kimliği',
  'endpointAdmin.catalog.col.status': 'Durum',
  'endpointAdmin.catalog.col.riskTier': 'Risk',
  'endpointAdmin.catalog.col.enabled': 'Aktif',
  'endpointAdmin.catalog.col.lastUpdatedAt': 'Son Güncelleme',
  'endpointAdmin.catalog.drawer.title.new': 'Yeni Katalog Öğesi',
  'endpointAdmin.catalog.drawer.title.edit': 'Katalog Öğesini Düzenle',
  'endpointAdmin.catalog.drawer.close': 'Kapat',
  'endpointAdmin.catalog.drawer.cancel': 'İptal',
  'endpointAdmin.catalog.drawer.save.new': 'Oluştur',
  'endpointAdmin.catalog.drawer.save.edit': 'Kaydet',
  'endpointAdmin.catalog.drawer.loading': 'Katalog öğesi yükleniyor…',
  'endpointAdmin.catalog.drawer.unknownRule':
    'Bu öğe bilinmeyen şekilde bir detection rule içeriyor; düzenleme devre dışı (fail-closed).',
  'endpointAdmin.catalog.field.catalogItemId': 'Katalog Kimliği',
  'endpointAdmin.catalog.field.provider': 'Sağlayıcı',
  'endpointAdmin.catalog.field.packageId': 'Paket Kimliği',
  'endpointAdmin.catalog.field.displayName': 'Görünen Ad',
  'endpointAdmin.catalog.field.publisher': 'Yayıncı',
  'endpointAdmin.catalog.field.riskTier': 'Risk Seviyesi',
  'endpointAdmin.catalog.detection.heading': 'Detection Rule',
  'endpointAdmin.catalog.detection.serverAuthoritative':
    'Bu form ön kontrol gerçekleştirir; sunucu doğrulaması esastır.',
  'endpointAdmin.catalog.detection.type.WINGET_PACKAGE': 'WinGet Paketi',
  'endpointAdmin.catalog.detection.type.REGISTRY_UNINSTALL': 'Registry (Uninstall Anahtarı)',
  'endpointAdmin.catalog.detection.type.FILE_EXISTS': 'Dosya Var mı',
  'endpointAdmin.catalog.detection.type.FILE_SHA256': 'Dosya SHA-256',
  'endpointAdmin.catalog.detection.type.FILE_VERSION': 'Dosya Sürümü',
  'endpointAdmin.catalog.detection.winget.packageId': 'WinGet Paket Kimliği',
  'endpointAdmin.catalog.detection.winget.source': 'Kaynak (opsiyonel)',
  'endpointAdmin.catalog.detection.registry.displayNamePattern': 'Görünen Ad Deseni',
  'endpointAdmin.catalog.detection.registry.minVersion': 'Minimum Sürüm (opsiyonel)',
  'endpointAdmin.catalog.detection.file.absolutePath': 'Mutlak Yol (C:\\Program Files\\…)',
  'endpointAdmin.catalog.detection.sha256.expectedSha256': 'Beklenen SHA-256 (64 hex)',
  'endpointAdmin.catalog.detection.sha256.maxHashBytes': 'Maks. Bayt (≤ 512 MiB, opsiyonel)',
  'endpointAdmin.catalog.detection.version.fileVersionField': 'Sürüm Kaynağı',
  'endpointAdmin.catalog.detection.version.field.FILE_VERSION': 'FileVersion',
  'endpointAdmin.catalog.detection.version.field.PRODUCT_VERSION': 'ProductVersion',
  'endpointAdmin.catalog.detection.version.predicateKind': 'Predikat',
  'endpointAdmin.catalog.detection.version.kind.EXACT': 'Eşit',
  'endpointAdmin.catalog.detection.version.kind.MIN': 'En Az',
  'endpointAdmin.catalog.detection.version.kind.RANGE': 'Aralık',
  'endpointAdmin.catalog.detection.version.value': 'Sürüm',
  'endpointAdmin.catalog.detection.version.min': 'Min Sürüm',
  'endpointAdmin.catalog.detection.version.max': 'Maks Sürüm',
  'endpointAdmin.catalog.detection.version.minInclusive': 'Min dahil',
  'endpointAdmin.catalog.detection.version.maxInclusive': 'Maks dahil',
  'endpointAdmin.catalog.validation.path.ok': 'Yol biçimi geçerli görünüyor (ön kontrol).',
  'endpointAdmin.catalog.validation.path.pathRequired': 'Mutlak yol zorunlu.',
  'endpointAdmin.catalog.validation.path.unc': 'UNC yolları (\\\\server\\share) yasak.',
  'endpointAdmin.catalog.validation.path.forwardSlash':
    'Slaş (/) yerine ters slaş (\\) kullanılmalı.',
  'endpointAdmin.catalog.validation.path.envVar': 'Ortam değişkeni (%VAR%) yasak.',
  'endpointAdmin.catalog.validation.path.parentTraversal': 'Üst dizin (..) segmenti yasak.',
  'endpointAdmin.catalog.validation.path.dotSegment': 'Geçerli dizin (.) segmenti yasak.',
  'endpointAdmin.catalog.validation.path.shortName83': '8.3 kısa ad biçimi (PROGRA~1) yasak.',
  'endpointAdmin.catalog.validation.path.ads': 'Alternate Data Stream (path:stream) yasak.',
  'endpointAdmin.catalog.validation.path.controlChar': 'Kontrol karakterleri yasak.',
  'endpointAdmin.catalog.validation.path.notAbsolute': 'Yol mutlak olmalı (örn. C:\\…).',
  'endpointAdmin.catalog.validation.path.allowlist':
    'Yol izin listesindeki bir dizinde olmalı (Program Files / ProgramData / Windows).',
  'endpointAdmin.catalog.validation.sha256.invalid': 'SHA-256 64 küçük harfli onaltılık olmalı.',
  'endpointAdmin.catalog.validation.sha256.maxHashBytesInvalid':
    'Maks bayt 0 ile 512 MiB arasında pozitif tam sayı olmalı.',
  'endpointAdmin.catalog.permission.required':
    'Bu kataloğu düzenlemek için endpoint:catalog:write yetkisi gerekli.',
  'endpointAdmin.catalog.error.fetch': 'Katalog öğesi alınamadı.',
  'endpointAdmin.catalog.error.forbidden':
    'ENDPOINT_CATALOG_AUTHOR / catalog yazma yetkisi gerekli.',
  'endpointAdmin.catalog.error.validation': 'Sunucu doğrulaması başarısız oldu.',
  'endpointAdmin.catalog.error.badRequest': 'Geçersiz istek; alanları kontrol edin.',
  'endpointAdmin.catalog.error.generic': 'Kayıt sırasında bir hata oluştu.',

  // platform-web #922 — catalog uninstall-support setting (maker-checker).
  'endpointAdmin.catalog.uninstallSupport.heading': 'Kaldırma desteği',
  'endpointAdmin.catalog.uninstallSupport.help':
    'Bu ayar yukarıdaki formla kaydedilmez. Bir yönetici değişikliği önerir, farklı bir yönetici onaylar.',
  'endpointAdmin.catalog.uninstallSupport.value.on':
    'Açık: bu yazılım için kaldırma talebi oluşturulabilir.',
  'endpointAdmin.catalog.uninstallSupport.value.off':
    'Kapalı: bu yazılım için kaldırma talebi oluşturulamaz.',
  'endpointAdmin.catalog.uninstallSupport.value.unknown': 'Mevcut değer sunucudan alınamadı.',
  'endpointAdmin.catalog.uninstallSupport.loading': 'Bekleyen değişiklik önerileri yükleniyor…',
  'endpointAdmin.catalog.uninstallSupport.loadError':
    'Bekleyen değişiklik önerileri alınamadı; bu ayar şu an değiştirilemez.',
  'endpointAdmin.catalog.uninstallSupport.notApproved':
    'Bu ayar yalnız onaylı (APPROVED) katalog öğelerinde değiştirilebilir.',
  'endpointAdmin.catalog.uninstallSupport.reasonLabel': 'Gerekçe',
  'endpointAdmin.catalog.uninstallSupport.propose.on': 'Kaldırma desteğini açmayı öner',
  'endpointAdmin.catalog.uninstallSupport.propose.off': 'Kaldırma desteğini kapatmayı öner',
  'endpointAdmin.catalog.uninstallSupport.pending.on': 'Onay bekliyor: kaldırma desteği açılacak.',
  'endpointAdmin.catalog.uninstallSupport.pending.off':
    'Onay bekliyor: kaldırma desteği kapatılacak.',
  'endpointAdmin.catalog.uninstallSupport.pending.proposedBy': 'Öneren:',
  'endpointAdmin.catalog.uninstallSupport.ownRequest':
    'Bu değişikliği siz önerdiniz; onayı farklı bir yönetici vermelidir.',
  'endpointAdmin.catalog.uninstallSupport.approve': 'Onayla',
  'endpointAdmin.catalog.uninstallSupport.reject': 'Reddet',
  'endpointAdmin.catalog.uninstallSupport.rejectNeedsReason': 'Reddetmek için gerekçe girin.',
  'endpointAdmin.catalog.uninstallSupport.done.proposed':
    'Öneri kaydedildi; farklı bir yöneticinin onayı bekleniyor.',
  'endpointAdmin.catalog.uninstallSupport.done.approved': 'Onaylandı; ayar uygulandı.',
  'endpointAdmin.catalog.uninstallSupport.done.rejected': 'Öneri reddedildi; ayar değişmedi.',
  'endpointAdmin.catalog.uninstallSupport.error.forbidden':
    'İşleme izin verilmedi: kendi önerinizi onaylayamazsınız veya yönetim yetkiniz yok.',
  'endpointAdmin.catalog.uninstallSupport.error.conflict':
    'Öğenin veya önerinin durumu bu işleme uygun değil.',
  'endpointAdmin.catalog.uninstallSupport.error.generic': 'Kaldırma desteği işlemi tamamlanamadı.',

  // AG-028 Phase 3 — Managed Uninstall (device drawer + approval page).
  // Catalog row uninstall action.
  'endpointAdmin.drawer.softwareCatalog.kaldir': 'Kaldır',
  'endpointAdmin.drawer.softwareCatalog.kaldir.offlineHint':
    'Cihaz çevrim dışı; kaldırma talebi gönderilebilir ama ajan bağlanınca işlenir.',
  // Uninstall confirm modal.
  'endpointAdmin.drawer.uninstall.modal.title': '{name} kaldırma',
  'endpointAdmin.drawer.uninstall.modal.warning':
    'Bu işlem cihazdan yazılımı kaldırma talebi oluşturur. Talep, farklı bir yöneticinin onayından sonra yürütülür (maker-checker). Kaldırma yalnızca platformun kurduğu yazılım için yapılabilir.',
  'endpointAdmin.drawer.uninstall.reason.label': 'Kaldırma gerekçesi (zorunlu)',
  'endpointAdmin.drawer.uninstall.reason.placeholder':
    'Örn. lisans iptali / güvenlik politikası gereği kaldırılıyor',
  'endpointAdmin.drawer.uninstall.reason.required': 'Kaldırma gerekçesi zorunludur.',
  'endpointAdmin.drawer.uninstall.cancel': 'Vazgeç',
  'endpointAdmin.drawer.uninstall.confirm': 'Kaldırma talebi gönder',
  'endpointAdmin.drawer.uninstall.toast.success': 'Kaldırma talebi gönderildi, onay bekliyor.',
  // Propose/approve error headlines (HTTP-status keyed — Codex 019e93ab b3:
  // the verbatim server message is rendered as detail; no sub-reason
  // substring matching since the five 422 reasons share one status).
  'endpointAdmin.drawer.uninstall.error.badRequest': 'Geçersiz istek',
  'endpointAdmin.drawer.uninstall.error.forbidden': 'Bu kaldırma talebini oluşturma yetkin yok.',
  'endpointAdmin.drawer.uninstall.error.notFound': 'Cihaz veya katalog kalemi bulunamadı',
  'endpointAdmin.drawer.uninstall.error.conflict':
    'Bu cihaz + uygulama için zaten açık bir kaldırma talebi var',
  'endpointAdmin.drawer.uninstall.error.rejected':
    'Kaldırma kapısı geçilmedi (talep kabul edilmedi)',
  'endpointAdmin.drawer.uninstall.error.dependency':
    'Ajan ulaşılamıyor; bağlandıktan sonra tekrar deneyin',
  'endpointAdmin.drawer.uninstall.error.disabled': 'Kaldırma özelliği şu an kapalı',
  'endpointAdmin.drawer.uninstall.error.generic': 'Kaldırma talebi gönderilemedi',
  'endpointAdmin.drawer.uninstall.error.genericDetail':
    'Sunucu bir ayrıntı döndürmedi. Lütfen daha sonra tekrar deneyin.',
  // Open request pills (drawer).
  'endpointAdmin.drawer.uninstall.openRequests.heading': 'Onay bekleyen kaldırmalar',
  'endpointAdmin.drawer.uninstall.openRequests.approveLink': 'Onay merkezinde aç',
  // Recent uninstalls table (drawer).
  'endpointAdmin.drawer.uninstall.recentUninstalls.heading': 'Son Kaldırmalar',
  'endpointAdmin.drawer.uninstall.recentUninstalls.loading': 'Son kaldırmalar yükleniyor…',
  'endpointAdmin.drawer.uninstall.recentUninstalls.empty': 'Henüz kaldırma kaydı yok.',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.result': 'Sonuç',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.verification': 'Doğrulama',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.exitCode': 'Çıkış Kodu',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.reportedAt': 'Zaman',
  // Request state labels.
  'endpointAdmin.drawer.uninstall.state.PENDING_APPROVAL': 'Onay bekliyor',
  'endpointAdmin.drawer.uninstall.state.APPROVED': 'Onaylandı',
  'endpointAdmin.drawer.uninstall.state.QUEUED': 'Sıraya alındı',
  'endpointAdmin.drawer.uninstall.state.CLAIMED': 'Ajan aldı',
  'endpointAdmin.drawer.uninstall.state.RUNNING': 'Çalışıyor',
  'endpointAdmin.drawer.uninstall.state.TERMINAL': 'Tamamlandı',
  // Result-status labels + aria (exhaustive).
  'endpointAdmin.drawer.uninstall.resultStatus.SUCCEEDED_VERIFIED': 'Başarılı (doğrulandı)',
  'endpointAdmin.drawer.uninstall.resultStatus.SUCCEEDED_VERIFIED.aria':
    'Kaldırma başarılı ve yazılımın gittiği doğrulandı',
  'endpointAdmin.drawer.uninstall.resultStatus.SKIP_ALREADY_ABSENT': 'Atlandı (zaten yok)',
  'endpointAdmin.drawer.uninstall.resultStatus.SKIP_ALREADY_ABSENT.aria':
    'Ön kontrol yazılımı bulamadı; kaldırma çalıştırılmadı',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_VERIFY_GHOST': 'Başarısız (hâlâ mevcut)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_VERIFY_GHOST.aria':
    'Komut başarılı görünse de yazılım kaldırma sonrası hâlâ tespit edildi',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_EXIT': 'Başarısız (çıkış kodu)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_EXIT.aria':
    'Kaldırma komutu sıfır olmayan çıkış kodu döndürdü ve yokluk doğrulanamadı',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_RESIDUE': 'Kısmi (kalıntı)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_RESIDUE.aria':
    'Kaldırma sonrası dosya mevcut ama hash/sürüm uyuşmuyor (kalıntı)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_INCONCLUSIVE': 'Kısmi (belirsiz)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_INCONCLUSIVE.aria':
    'Kaldırma sonrası doğrulama belirsiz; yokluk teyit edilemedi',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_PRECHECK_INCONCLUSIVE':
    'Başarısız (ön kontrol belirsiz)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_PRECHECK_INCONCLUSIVE.aria':
    'Ön kontrol prob hatası; güvenli tarafta kalındı (kaldırma çalıştırılmadı)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_PLATFORM':
    'Başarısız (desteklenmeyen platform)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_PLATFORM.aria':
    'Windows / winget olmayan platform; kaldırma desteklenmiyor',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_VERIFICATION':
    'Başarısız (doğrulama desteklenmiyor)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_VERIFICATION.aria':
    'Katalog tespit kuralı türü kaldırma doğrulaması için desteklenmiyor',
  'endpointAdmin.drawer.uninstall.resultStatus.unknown.aria':
    'Bilinmeyen sonuç kodu (ham değer gösteriliyor)',
  // Verification labels + aria (exhaustive).
  'endpointAdmin.drawer.uninstall.verification.ABSENT_VERIFIED': 'Yok (doğrulandı)',
  'endpointAdmin.drawer.uninstall.verification.ABSENT_VERIFIED.aria':
    'Tespit probu yazılımın yokluğunu yetkili biçimde doğruladı',
  'endpointAdmin.drawer.uninstall.verification.PRESENT_VERIFIED': 'Mevcut (doğrulandı)',
  'endpointAdmin.drawer.uninstall.verification.PRESENT_VERIFIED.aria':
    'Tespit probu yazılımın hâlâ mevcut olduğunu doğruladı',
  'endpointAdmin.drawer.uninstall.verification.RESIDUE_PRESENT': 'Kalıntı mevcut',
  'endpointAdmin.drawer.uninstall.verification.RESIDUE_PRESENT.aria':
    'Tespit probu kalıntı (kısmi mevcudiyet) buldu',
  'endpointAdmin.drawer.uninstall.verification.VERIFY_INCONCLUSIVE': 'Belirsiz',
  'endpointAdmin.drawer.uninstall.verification.VERIFY_INCONCLUSIVE.aria':
    'Tespit probu belirsiz / hatalı / desteklenmiyor',
  'endpointAdmin.drawer.uninstall.verification.NOT_RUN': 'Çalıştırılmadı',
  'endpointAdmin.drawer.uninstall.verification.NOT_RUN.aria':
    'Doğrulama çalıştırılmadı (zaten yok atlama durumu)',
  'endpointAdmin.drawer.uninstall.verification.unknown.aria':
    'Bilinmeyen doğrulama kodu (ham değer gösteriliyor)',
  // Approval page (device-scoped, approve-only).
  'endpointAdmin.uninstallApproval.heading': 'Kaldırma onayı',
  'endpointAdmin.uninstallApproval.ownerExceptionSubtitle':
    'Bu talep, owner tarafından izin verilen süreli TEST istisnası kapsamındadır. Bağımsız ikinci yönetici onayı değildir.',
  'endpointAdmin.uninstallApproval.ownerException':
    'Yalnız bu talep için TEST owner istisnası. Son geçerlilik:',
  'endpointAdmin.uninstallApproval.subtitle':
    'Bu kaldırma talebini ikinci yönetici olarak onaylayın. Talebi oluşturan onaylayamaz (maker-checker).',
  'endpointAdmin.uninstallApproval.loading': 'Talep yükleniyor…',
  'endpointAdmin.uninstallApproval.notFound': 'Kaldırma talebi bulunamadı veya artık açık değil.',
  'endpointAdmin.uninstallApproval.notPending':
    'Bu talep onay bekleyen durumda değil; onaylanamaz.',
  'endpointAdmin.uninstallApproval.selfApproveBlocked':
    'Kendi oluşturduğun kaldırma talebini onaylayamazsın.',
  'endpointAdmin.uninstallApproval.error.forbidden':
    'Bu kaldırma talebini onaylama yetkin yok (maker-checker).',
  'endpointAdmin.uninstallApproval.actorUnverified':
    'Aktif yönetici kimliği doğrulanamadı; onay devre dışı.',
  'endpointAdmin.uninstallApproval.approved': 'Kaldırma talebi onaylandı ve komut gönderildi.',
  'endpointAdmin.uninstallApproval.field.state': 'Durum',
  'endpointAdmin.uninstallApproval.field.createdBy': 'Oluşturan',
  'endpointAdmin.uninstallApproval.field.requestId': 'Talep Kimliği',
  'endpointAdmin.uninstallApproval.field.proposeReason': 'Talep gerekçesi',
  'endpointAdmin.uninstallApproval.reason.label': 'Onay gerekçesi (opsiyonel)',
  'endpointAdmin.uninstallApproval.reason.placeholder': 'Örn. güvenlik onayı verildi',
  'endpointAdmin.uninstallApproval.approve': 'Onayla',
  'endpointAdmin.uninstallApproval.back': 'Geri',

  // Faz 22.6 — VIEW_ONLY operator screen-observation viewer.
  'endpointAdmin.remoteView.title': 'Canlı Ekran İzleme (Yalnız İzleme)',
  'endpointAdmin.remoteView.missingParams':
    'Oturum kimliği veya akış kimliği eksik; izleme başlatılamaz.',
  'endpointAdmin.remoteView.badge.viewOnly': 'YALNIZ İZLEME',
  'endpointAdmin.remoteView.badge.recordingOff': 'KAYIT KAPALI',
  'endpointAdmin.remoteView.badge.attended': 'Kullanıcı Onaylı',
  'endpointAdmin.remoteView.status.awaitingAuth': 'Güvenli oturum hazırlanıyor…',
  'endpointAdmin.remoteView.status.connecting': 'Bağlanıyor…',
  'endpointAdmin.remoteView.status.live': 'Canlı',
  'endpointAdmin.remoteView.status.closed': 'Oturum kapandı',
  'endpointAdmin.remoteView.status.error': 'Bağlantı hatası',
  'endpointAdmin.remoteView.status.forbidden': 'Bu oturumu izleme yetkiniz yok',
  'endpointAdmin.remoteView.status.busy': 'Bu oturumu başka bir operatör izliyor',
  'endpointAdmin.remoteView.stop': 'İzlemeyi Durdur',
  'endpointAdmin.remoteView.alt': 'Uzak cihaz ekranı (canlı kare)',
  'endpointAdmin.remoteView.waiting': 'İlk kare bekleniyor…',
  'endpointAdmin.remoteView.frameCount': 'Kare',
  'endpointAdmin.remoteView.lastFrame': 'Son kare',
  'endpointAdmin.remoteView.noInputNote':
    'Bu görünüm yalnızca izlemedir — fare/klavye girişi uzak cihaza iletilmez.',

  // Faz 22 ürün-yüzeyi Genel Bakış paneli (platform-web #922, slice S5 — Codex GO).
  'endpointAdmin.nav.section.overview': 'Genel Bakış',
  'endpointAdmin.nav.overview': 'Panel',
  'endpointAdmin.overview.title': 'Genel Bakış',
  'endpointAdmin.overview.subtitle':
    'Filo, uyum, cihaz kaydı ve yayın taslaklarının tek ekranda özeti.',
  // Kartlar arası paylaşılan durum metinleri. Hata/yetki/etkin-değil sınıflandırması
  // artık paylaşılan CapabilityState'ten gelir (endpointAdmin.capabilityState.*).
  'endpointAdmin.overview.state.retry': 'Yeniden dene',
  'endpointAdmin.overview.state.updating': 'Güncelleniyor…',
  'endpointAdmin.overview.state.loading': 'Yükleniyor…',
  'endpointAdmin.overview.state.empty': 'Bulunmadı',
  // Önbellekteki veri gösterilirken arka plan yenileme başarısız oldu (must-fix 2).
  'endpointAdmin.overview.state.staleError': 'Son veri gösteriliyor; yenilenemedi',
  // Kart 1 — Filo durumu. STALE = "son bağlantısı gecikmiş" (asla "stale envanter").
  'endpointAdmin.overview.fleet.title': 'Filo durumu',
  'endpointAdmin.overview.fleet.managedTotal': 'Yönetilen cihaz',
  'endpointAdmin.overview.fleet.online': 'Çevrimiçi',
  'endpointAdmin.overview.fleet.stale': 'Son bağlantısı gecikmiş',
  'endpointAdmin.overview.fleet.offline': 'Çevrimdışı',
  'endpointAdmin.overview.fleet.pendingEnrollment': 'Kayıt bekleyen',
  'endpointAdmin.overview.fleet.decommissioned': 'Hizmet dışı',
  // Kart 2 — Uyum riskleri (birleşik "% uyumlu" skoru YOK; her metrik ayrı).
  'endpointAdmin.overview.compliance.title': 'Uyum riskleri',
  'endpointAdmin.overview.compliance.nonCompliant': 'Uyumsuz',
  'endpointAdmin.overview.compliance.unauthorized': 'Yetkisiz',
  'endpointAdmin.overview.compliance.unknown': 'Bilinmiyor',
  // Kart 3 — Kritik uyum boşlukları (yalnızca GÖZLEMLENEN cihazlar, tüm filo değil).
  'endpointAdmin.overview.gaps.title': 'Kritik uyum boşlukları',
  'endpointAdmin.overview.gaps.metric': 'Boşluk barındıran cihaz',
  // {window} = yanıttaki filterEcho.freshnessWindow'dan türetilen insan-okunur pencere
  // (istek sabitinden DEĞİL). Boşluk türleri gapType.* anahtarlarından çevrilir.
  'endpointAdmin.overview.gaps.freshness':
    '{window} içinde gözlemlenen cihazlar · {computedAt} itibarıyla',
  'endpointAdmin.overview.gaps.window.days': '{n} gün',
  'endpointAdmin.overview.gaps.window.hours': '{n} saat',
  'endpointAdmin.overview.gaps.observedNote': 'Yalnızca gözlemlenen cihazlar (tüm filo değil)',
  // Kart 4 — Kayıt sağlığı.
  'endpointAdmin.overview.enrollment.title': 'Kayıt sağlığı',
  'endpointAdmin.overview.enrollment.pending': 'Bekleyen',
  'endpointAdmin.overview.enrollment.expired': 'Süresi dolmuş',
  'endpointAdmin.overview.enrollment.consumed': 'Kullanılmış',
  // Kart 5 — Onay bekleyen yayın taslakları.
  'endpointAdmin.overview.drafts.title': 'Onay bekleyen yayın taslakları',
  'endpointAdmin.overview.drafts.agentUpdates': 'Ajan güncelleme taslakları',
  'endpointAdmin.overview.drafts.softwareBundles': 'Yazılım paketi taslakları',
  'endpointAdmin.overview.drafts.total': 'Toplam taslak',
  // Kart 6 — Son etkinlikler (liste kartı, toplam-sayı KPI'ı değil).
  'endpointAdmin.overview.activity.title': 'Son etkinlikler',
  'endpointAdmin.overview.activity.viewAll': 'Tümünü gör',
  'endpointAdmin.overview.activity.empty': 'Henüz etkinlik yok',
  'endpointAdmin.overview.activity.unknownActor': 'Bilinmeyen',
  // Faz 22 S4a — paylaşılan CapabilityState (classifyCapabilityError kind'leri).
  // Endpoint-özel sınıflandırma UI'a burada dürüst tek dille yansır; ham hata gövdesi UI'da GÖSTERİLMEZ.
  'endpointAdmin.capabilityState.empty.title': 'Kayıt yok',
  'endpointAdmin.capabilityState.empty.description': 'Bu görünümde gösterilecek kayıt bulunamadı.',
  'endpointAdmin.capabilityState.forbidden.title': 'Erişim yetkiniz yok',
  'endpointAdmin.capabilityState.forbidden.description':
    'Bu yüzeyi görüntüleme yetkiniz yok. Erişim için yöneticinize başvurun.',
  'endpointAdmin.capabilityState.notEnabled.title': 'Özellik etkin değil',
  'endpointAdmin.capabilityState.notEnabled.description':
    'Bu özellik bu ortamda etkinleştirilmemiş.',
  'endpointAdmin.capabilityState.disabled.title': 'Özellik devre dışı',
  'endpointAdmin.capabilityState.disabled.description': 'Bu özellik bu dağıtımda kapatılmış.',
  'endpointAdmin.capabilityState.temporarilyUnavailable.title': 'Geçici olarak kullanılamıyor',
  'endpointAdmin.capabilityState.temporarilyUnavailable.description':
    'Servise şu anda ulaşılamıyor. Birazdan yeniden deneyin.',
  'endpointAdmin.capabilityState.error.title': 'Veri alınamadı',
  'endpointAdmin.capabilityState.error.description':
    'Beklenmeyen bir hata oluştu. Yeniden deneyebilirsiniz.',
  'endpointAdmin.capabilityState.retry': 'Yeniden dene',
  // Faz 22 S4b — paylaşılan MANAGE-yetkisi ipucu (VIEW-only kullanıcı disabled
  // aksiyonun NEDENİNİ görsün). Domain-bağımsız tek key; per-sayfa ödünç alınmaz.
  // Yalnız AKSİYON yetkisinden bahseder — "görüntüleyebilirsiniz" DEMEZ, çünkü aynı
  // sayfa kendi endpoint'inden 403/forbidden (CapabilityState) gösteriyor olabilir
  // (Codex S4b P1: coarse VIEW sinyali ≠ sayfa-özel can_view). Çelişki üretmez.
  'endpointAdmin.authz.manageRequired': 'Değişiklik yapmak için yönetme yetkisi gerekir.',
} as const;

const DICT_EN: Record<keyof typeof DICT_TR, string> = {
  'endpointAdmin.title': 'Endpoint Administration',
  // Faz 22 product-surface in-MFE IA left-nav (platform-web #922, slice S1)
  'endpointAdmin.nav.section.devices': 'Devices',
  'endpointAdmin.nav.section.software': 'Software & Deployment',
  'endpointAdmin.nav.section.security': 'Security & Compliance',
  'endpointAdmin.nav.section.audit': 'Audit',
  'endpointAdmin.nav.devices': 'All Devices',
  'endpointAdmin.nav.status': 'Service Status',
  'endpointAdmin.nav.catalog': 'Software Catalog',
  'endpointAdmin.nav.bundles': 'Approved Bundles',
  'endpointAdmin.nav.agentUpdates': 'Agent Updates',
  // platform-web#982 — dual-control inbox for destructive endpoint commands.
  'endpointAdmin.nav.commandApprovals': 'Command Approvals',
  // platform-web#985 — see the Turkish block; values come from
  // platform-agent internal/selfupdate/contract.go.
  'endpointAdmin.command.updateStage.STAGED_ACTIVATION_READY':
    'Downloaded and verified — awaiting activation (the running version has not changed yet)',
  'endpointAdmin.command.updateStage.ACTIVATED': 'Activated — the new version is running',
  'endpointAdmin.command.updateStage.NOOP_ALREADY_CURRENT':
    'The device was already on the target version',
  'endpointAdmin.command.updateStage.PENDING_REBOOT': 'Activated — awaiting reboot',
  'endpointAdmin.command.updateStage.ACTIVATION_FAILED': 'Activation failed',
  'endpointAdmin.command.updateStage.ROLLED_BACK': 'Rolled back to the previous version',
  'endpointAdmin.command.updateStage.FAILED_STAGE': 'Failed during download/verification',
  'endpointAdmin.commandApproval.title': 'Pending Command Approvals',
  'endpointAdmin.commandApproval.subtitle':
    'Endpoint commands that require dual control. Whoever raised a command cannot approve it.',
  'endpointAdmin.commandApproval.loading': 'Loading pending approvals…',
  'endpointAdmin.commandApproval.loadError': 'Could not load pending approvals.',
  'endpointAdmin.commandApproval.empty': 'No command is waiting for approval.',
  'endpointAdmin.commandApproval.issuedBy': 'Raised by:',
  'endpointAdmin.commandApproval.ownCommand':
    'You raised this command; a second administrator has to decide it.',
  'endpointAdmin.commandApproval.decide': 'Decide',
  'endpointAdmin.commandApproval.approve': 'Approve',
  'endpointAdmin.commandApproval.reject': 'Reject',
  'endpointAdmin.commandApproval.reasonLabel': 'Reason (required to reject)',
  'endpointAdmin.commandApproval.rejectNeedsReason': 'Enter a reason to reject.',
  'endpointAdmin.commandApproval.done.APPROVE': 'Approved; the command is being dispatched.',
  'endpointAdmin.commandApproval.done.REJECT': 'Rejected; the command will not be dispatched.',
  'endpointAdmin.commandApproval.error.selfApprove':
    'You cannot approve a command you raised; a second administrator has to decide it.',
  'endpointAdmin.commandApproval.error.conflict':
    'This command is no longer awaiting approval (it may have been approved, rejected or expired).',
  'endpointAdmin.commandApproval.error.generic': 'Could not record the approval decision.',
  'endpointAdmin.nav.outdated': 'Outdated Software',
  'endpointAdmin.nav.prohibited': 'Prohibited Software',
  'endpointAdmin.nav.softwareDiff': 'Software Changes',
  'endpointAdmin.nav.enrollments': 'Device Enrollment',
  'endpointAdmin.nav.compliance': 'Compliance Status',
  'endpointAdmin.nav.compliancePolicies': 'Compliance Policies',
  'endpointAdmin.nav.complianceGaps': 'Compliance Gaps',
  'endpointAdmin.nav.audit': 'Audit Log',
  'endpointAdmin.status.heading': 'Service Status',
  'endpointAdmin.status.loading': 'Loading status…',
  'endpointAdmin.status.error': 'Failed to load status.',
  'endpointAdmin.status.field.service': 'Service',
  'endpointAdmin.status.field.status': 'Status',
  'endpointAdmin.status.field.apiVersion': 'API Version',
  'endpointAdmin.status.field.deviceCredentialProvider': 'Device Credential Provider',
  'endpointAdmin.status.field.timestamp': 'Measured At',
  // (endpointAdmin.forbidden.* removed — ForbiddenPage now uses the shared
  //  CapabilityState kind="forbidden"; single forbidden source.)
  'endpointAdmin.devices.heading': 'Endpoint Devices',
  'endpointAdmin.devices.loading': 'Loading devices…',
  'endpointAdmin.devices.error': 'Failed to load device list.',
  'endpointAdmin.devices.bulk.trigger': 'Actions',
  'endpointAdmin.devices.bulk.running': 'Working…',
  'endpointAdmin.devices.bulk.noSelection': 'Select one or more devices from the list first.',
  'endpointAdmin.devices.bulk.collect.label': 'Collect Inventory Now',
  'endpointAdmin.devices.bulk.collect.reason': 'Bulk inventory collection (devices list)',
  'endpointAdmin.devices.bulk.evaluate.label': 'Evaluate Compliance',
  'endpointAdmin.devices.bulk.resultOk': '{action}: queued for {count} device(s).',
  'endpointAdmin.devices.bulk.resultPartial': '{action}: {ok} succeeded, {fail} failed.',
  'endpointAdmin.devices.bulk.resultOkSkipped':
    '{action}: queued for {count} device(s) ({skipped} offline, skipped).',
  'endpointAdmin.devices.bulk.collect.noneOnline':
    'None of the selected devices are online; cannot collect inventory.',
  'endpointAdmin.devices.bulk.lifecycle.decommission.label': 'Decommission Selected',
  'endpointAdmin.devices.bulk.lifecycle.reactivate.label': 'Reactivate Selected',
  'endpointAdmin.devices.bulk.lifecycle.modal.title.decommission': 'Bulk Decommission Devices',
  'endpointAdmin.devices.bulk.lifecycle.modal.title.reactivate': 'Bulk Reactivate Devices',
  'endpointAdmin.devices.bulk.lifecycle.modal.warning.decommission':
    'The selected devices will be decommissioned: pending commands, maintenance tokens and open uninstall requests are cancelled. Reversible — data is not deleted, but cancelled operations are not automatically restored.',
  'endpointAdmin.devices.bulk.lifecycle.modal.warning.reactivate':
    'The selected devices will be reactivated. Online status is regained on the next heartbeat.',
  'endpointAdmin.devices.bulk.lifecycle.modal.counts':
    'Selected: {selected} · To process: {eligible} · Skipped: {skipped}',
  'endpointAdmin.devices.bulk.lifecycle.modal.ack':
    'I understand I am decommissioning {eligible} device(s).',
  'endpointAdmin.devices.bulk.lifecycle.modal.error': 'An error occurred during the operation.',
  'endpointAdmin.devices.bulk.lifecycle.noneEligible':
    'None of the selected devices are eligible for this action.',
  'endpointAdmin.devices.bulk.lifecycle.result':
    'Bulk {action}: {ok} succeeded, {fail} failed, {skipped} skipped.',
  'endpointAdmin.devices.forbidden': 'You do not have permission to view devices.',
  'endpointAdmin.devices.empty': 'No devices enrolled yet.',
  'endpointAdmin.devices.countLabel': 'Total',
  'endpointAdmin.devices.col.hostname': 'Hostname',
  'endpointAdmin.devices.col.os': 'Operating System',
  'endpointAdmin.devices.col.agentVersion': 'Agent Version',
  'endpointAdmin.devices.col.activeUser': 'Active User',
  'endpointAdmin.devices.col.status': 'Status',
  'endpointAdmin.devices.col.lastSeenAt': 'Last Seen',
  'endpointAdmin.devices.status.PENDING_ENROLLMENT': 'Pending enrollment',
  'endpointAdmin.devices.status.ONLINE': 'Online',
  'endpointAdmin.devices.status.STALE': 'Stale',
  'endpointAdmin.devices.status.OFFLINE': 'Offline',
  'endpointAdmin.devices.status.DECOMMISSIONED': 'Decommissioned',
  // #1154 PR-3 — server-mode grid + İndir export
  'endpointAdmin.devices.subtitle':
    'Server-side device inventory; filter/sort and export to Excel/CSV from the Download menu.',
  'endpointAdmin.devices.quickFilterPlaceholder': 'Hostname, status, agent version…',
  'endpointAdmin.softwareTriage.quickFilterPlaceholder': 'Hostname, package, status…',
  'endpointAdmin.softwareTriage.outdated.title': 'Outdated Software',
  'endpointAdmin.softwareTriage.outdated.subtitle':
    'Focused list for devices with upgrade candidates.',
  'endpointAdmin.softwareTriage.prohibited.title': 'Prohibited Software Findings',
  'endpointAdmin.softwareTriage.prohibited.subtitle':
    'Triage list for devices with denylist matches.',
  'endpointAdmin.softwareTriage.diff.title': 'Software Diff List',
  'endpointAdmin.softwareTriage.diff.subtitle':
    'Devices with changes between the latest two inventory captures.',
  'endpointAdmin.devices.col.domain': 'Domain',
  'endpointAdmin.devices.col.memoryUsedPercent': 'Memory %',
  'endpointAdmin.devices.col.lowDisk': 'Low Disk',
  'endpointAdmin.devices.col.uptimeDays': 'Uptime (days)',
  'endpointAdmin.devices.col.longUptime': 'Long Uptime Warning',
  'endpointAdmin.devices.col.upgradeCount': 'Upgradable Software',
  'endpointAdmin.devices.col.upgradeTruncated': 'Upgrade List Truncated',
  // WEB-015 v2-a (DeviceGridColumns SCHEMA_VERSION = 3): prohibited-software + app-control
  'endpointAdmin.devices.col.prohibitedStatus': 'Prohibited Status',
  'endpointAdmin.devices.col.prohibitedDecision': 'Compliance Decision',
  'endpointAdmin.devices.col.prohibitedFindingsCount': 'Prohibited Findings',
  'endpointAdmin.devices.col.wdacMode': 'WDAC Mode',
  'endpointAdmin.devices.col.appIdSvcState': 'AppIDSvc State',
  // Codex 019e87aa iter-2 P1: OK ⇒ "Evaluated" (presence of pe row),
  // NOT "Compliant". COMPLIANT semantics stays on prohibited_decision.
  'endpointAdmin.devices.prohibitedStatus.NO_EVALUATION': 'Not Evaluated',
  'endpointAdmin.devices.prohibitedStatus.OK': 'Evaluated',
  // Backend `ComplianceDecision` enum: COMPLIANT, NON_COMPLIANT,
  // UNAUTHORIZED, UNKNOWN. v0 `INSUFFICIENT_DATA` was a draft-time guess
  // the backend never emits — replaced by the two ladder tiers it
  // actually produces.
  'endpointAdmin.devices.prohibitedDecision.COMPLIANT': 'Compliant',
  'endpointAdmin.devices.prohibitedDecision.NON_COMPLIANT': 'Non-Compliant',
  'endpointAdmin.devices.prohibitedDecision.UNAUTHORIZED': 'Unauthorized',
  'endpointAdmin.devices.prohibitedDecision.UNKNOWN': 'Unknown',
  'endpointAdmin.devices.wdacMode.OFF': 'Off',
  'endpointAdmin.devices.wdacMode.AUDIT': 'Audit',
  'endpointAdmin.devices.wdacMode.ENFORCE': 'Enforce',
  'endpointAdmin.devices.wdacMode.UNKNOWN': 'Unknown',
  'endpointAdmin.devices.appIdSvcState.RUNNING': 'Running',
  'endpointAdmin.devices.appIdSvcState.STOPPED': 'Stopped',
  'endpointAdmin.devices.appIdSvcState.DISABLED': 'Disabled',
  'endpointAdmin.devices.appIdSvcState.UNKNOWN': 'Unknown',
  // WEB-015 v2-b: diagnostics + startup + services sentinels
  'endpointAdmin.devices.col.diagnosticsLatency': 'Agent Last Poll Latency (ms)',
  'endpointAdmin.devices.col.diagnosticsLastErrorCode': 'Agent Last Error Code',
  'endpointAdmin.devices.col.diagnosticsLastErrorAt': 'Agent Last Error At',
  'endpointAdmin.devices.col.startupRdpEnabled': 'Startup RDP Enabled',
  'endpointAdmin.devices.col.startupFirewallEventLog': 'Startup Firewall Event Log',
  'endpointAdmin.devices.col.servicesCriticalStopped': 'Critical Stopped Services',
  // WEB-015 v2-d (backend SCHEMA_VERSION = 5): BE-024c DiffCache labels.
  'endpointAdmin.devices.col.softwareDiffStatus': 'Software Diff Status',
  'endpointAdmin.devices.col.softwareDiffAdded': 'Software Added',
  'endpointAdmin.devices.col.softwareDiffRemoved': 'Software Removed',
  'endpointAdmin.devices.col.softwareDiffVersionChanged': 'Software Version Changed',
  'endpointAdmin.devices.col.outdatedDiffStatus': 'Outdated Diff Status',
  'endpointAdmin.devices.col.outdatedDiffAdded': 'Outdated Added',
  'endpointAdmin.devices.col.outdatedDiffRemoved': 'Outdated Removed',
  'endpointAdmin.devices.col.outdatedDiffVersionChanged': 'Outdated Version Changed',
  'endpointAdmin.devices.col.outdatedDiffAvailableBumped': 'Outdated Available Version Bumped',
  'endpointAdmin.export.rowLimitExceeded':
    'Export exceeds the {limit}-row limit; narrow the view (filter) and retry.',
  'endpointAdmin.export.failed': 'Could not start the export.',
  // WEB-015 — Inventory CSV export (RBAC-gated, client-side)
  'endpointAdmin.export.csvLabel': 'Export CSV',
  'endpointAdmin.export.csvAria': 'Export device inventory as CSV',
  'endpointAdmin.export.emptyHint': 'No rows to export.',
  'endpointAdmin.export.truncatedNotice':
    'Exported the first {writtenRows} of {totalRows} rows (cap {rowCap}).',
  // #1146 — bulk snapshot column readiness (loading / fetch error /
  // per-group truncation). State, not past-tense export.
  'endpointAdmin.export.snapshotsLoading': 'Preparing health / outdated columns…',
  'endpointAdmin.export.snapshotsUnavailable':
    'Health / outdated columns could not be loaded; only the base inventory columns are available to export.',
  'endpointAdmin.export.snapshotsTruncated':
    'Fleet limit ({limit}) exceeded; the {groups} columns were omitted from this export.',
  'endpointAdmin.export.groupHealth': 'health',
  'endpointAdmin.export.groupOutdated': 'outdated',
  // WEB-015 v2 — Device-health (AG-033) + outdated-software (AG-036)
  // summary export columns + fail-closed sentinel values.
  'endpointAdmin.export.val.yes': 'Yes',
  'endpointAdmin.export.val.no': 'No',
  'endpointAdmin.export.val.unsupported': 'Unsupported',
  'endpointAdmin.export.val.incomplete': 'Incomplete',
  'endpointAdmin.export.col.health.supported': 'Health: Supported',
  'endpointAdmin.export.col.health.probeComplete': 'Health: Probe Complete',
  'endpointAdmin.export.col.health.anyLowDisk': 'Health: Low Disk',
  'endpointAdmin.export.col.health.memoryUsedPercent': 'Health: Memory Used %',
  'endpointAdmin.export.col.health.memoryHighPressure': 'Health: High Memory Pressure',
  'endpointAdmin.export.col.health.uptimeDays': 'Health: Uptime (days)',
  'endpointAdmin.export.col.health.longUptimeWarning': 'Health: Long Uptime',
  'endpointAdmin.export.col.outdated.supported': 'Outdated: Supported',
  'endpointAdmin.export.col.outdated.probeComplete': 'Outdated: Probe Complete',
  'endpointAdmin.export.col.outdated.hasUpgrades': 'Outdated: Has Upgrades',
  'endpointAdmin.export.col.outdated.upgradeCount': 'Outdated: Upgrade Count',
  'endpointAdmin.export.col.outdated.possiblyTruncated': 'Outdated: List Possibly Truncated',
  'endpointAdmin.audit.heading': 'Audit Events',
  'endpointAdmin.audit.subtitle': 'Last 50 events',
  'endpointAdmin.audit.refreshing': 'Refreshing…',
  'endpointAdmin.audit.loading': 'Loading audit events…',
  'endpointAdmin.audit.error': 'Failed to load audit events.',
  'endpointAdmin.audit.forbidden': 'You do not have permission to view audit events.',
  'endpointAdmin.audit.empty': 'No audit events match this filter.',
  'endpointAdmin.audit.filter.deviceId': 'Device ID (UUID)',
  'endpointAdmin.audit.filter.deviceIdInvalid':
    'Enter a valid UUID (e.g. xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx). The filter applies once a complete UUID is entered.',
  'endpointAdmin.audit.filter.eventType': 'Event type',
  'endpointAdmin.audit.col.occurredAt': 'Time',
  'endpointAdmin.audit.col.eventType': 'Event',
  'endpointAdmin.audit.col.action': 'Action',
  'endpointAdmin.audit.col.deviceId': 'Device',
  'endpointAdmin.audit.col.commandId': 'Command',
  'endpointAdmin.audit.col.subject': 'Subject',
  'endpointAdmin.drawer.close': 'Close',
  'endpointAdmin.drawer.tab.detay': 'Detail',
  'endpointAdmin.drawer.tab.islemler': 'Actions',
  'endpointAdmin.drawer.tab.audit': 'Audit History',
  'endpointAdmin.drawer.tab.software': 'Software',
  'endpointAdmin.drawer.software.sectionsLabel': 'Software sections',
  'endpointAdmin.drawer.tab.inventory': 'Installed',
  'endpointAdmin.drawer.tab.hardware': 'Hardware',
  'endpointAdmin.drawer.tab.health': 'Health',
  'endpointAdmin.drawer.tab.outdatedSoftware': 'Outdated',
  'endpointAdmin.drawer.tab.hotfixPosture': 'Hotfix Posture',
  'endpointAdmin.drawer.tab.diagnostics': 'Agent Diagnostics',
  'endpointAdmin.drawer.tab.services': 'Services',
  'endpointAdmin.drawer.tab.startupExposure': 'Startup + Exposure',
  'endpointAdmin.drawer.tab.appControl': 'Application Control',
  'endpointAdmin.drawer.tab.displayPolicy': 'Display Policy',
  'endpointAdmin.displayPolicy.title': 'Display Policy (screensaver + wallpaper)',
  'endpointAdmin.displayPolicy.loading': 'Loading…',
  'endpointAdmin.displayPolicy.featureDisabled':
    'The display-policy surface is currently disabled (feature flag: endpoint-admin.display-policy.enabled).',
  'endpointAdmin.displayPolicy.noPolicy': 'No managed display policy for this device.',
  'endpointAdmin.displayPolicy.current.heading': 'Current desired state',
  'endpointAdmin.displayPolicy.current.operation': 'Operation',
  'endpointAdmin.displayPolicy.current.screensaver': 'Screensaver',
  'endpointAdmin.displayPolicy.current.wallpaper': 'Wallpaper',
  'endpointAdmin.displayPolicy.current.lastEnforcement': 'Last enforcement',
  'endpointAdmin.displayPolicy.openProposal': 'Pending approval proposal',
  'endpointAdmin.displayPolicy.form.enforceHeading': 'Propose policy (ENFORCE)',
  'endpointAdmin.displayPolicy.form.screensaverEnabled': 'Screensaver enabled',
  'endpointAdmin.displayPolicy.form.timeoutSeconds': 'Timeout (s)',
  'endpointAdmin.displayPolicy.form.secureOnResume': 'Lock on resume (require password)',
  'endpointAdmin.displayPolicy.form.scrPath': 'Screensaver (.scr)',
  'endpointAdmin.displayPolicy.form.wallpaperEnabled': 'Manage wallpaper',
  'endpointAdmin.displayPolicy.form.style': 'Style',
  'endpointAdmin.displayPolicy.form.userCannotChange': 'User cannot change',
  'endpointAdmin.displayPolicy.form.assetRef': 'Asset reference',
  'endpointAdmin.displayPolicy.form.reason': 'Reason',
  'endpointAdmin.displayPolicy.action.propose': 'Propose',
  'endpointAdmin.displayPolicy.action.proposing': 'Proposing…',
  'endpointAdmin.displayPolicy.action.clear': 'Clear (CLEAR)',
  'endpointAdmin.displayPolicy.action.clearing': 'Clearing…',
  'endpointAdmin.displayPolicy.reasonRequired': 'A reason is required.',
  'endpointAdmin.displayPolicy.timeoutInvalid':
    'Screensaver timeout must be between 60 and 86400 seconds.',
  'endpointAdmin.displayPolicy.error.generic': 'The operation failed.',
  'endpointAdmin.displayPolicy.makerCheckerHint':
    'Every change is maker-checker: it creates a PENDING command that a second admin must approve from the Commands tab before it applies.',
  'endpointAdmin.drawer.tab.softwareDiff': 'Changes',
  'endpointAdmin.drawer.tab.outdatedSoftwareDiff': 'Outdated Changes',
  'endpointAdmin.drawer.tab.prohibitedSoftware': 'Prohibited',
  'endpointAdmin.drawer.tab.softwareCatalog': 'Catalog',
  // WEB-017 — Enrollment management (Faz 22.5.x)
  'endpointAdmin.enrollments.page.title': 'Device Enrollment Management',
  'endpointAdmin.enrollments.page.description':
    'Create a new Windows device enrollment or select a recovery/re-enrollment target for an enrolled device that cannot receive commands. Manage routine updates and TPM/certificate renewal for healthy devices from All Devices.',
  'endpointAdmin.enrollments.page.createButton': 'Create new enrollment',
  'endpointAdmin.enrollments.page.loading': 'Loading enrollments…',
  'endpointAdmin.enrollments.page.refreshing': 'Refreshing…',
  'endpointAdmin.enrollments.page.empty': 'No enrollments yet.',
  'endpointAdmin.enrollments.page.error':
    'Could not load enrollments. Retry or contact your administrator.',
  'endpointAdmin.enrollments.page.forbidden':
    'You do not have access to this page. Contact your administrator.',
  'endpointAdmin.enrollments.page.notDeployed':
    'The enrollment management page is not deployed to this environment yet (backend 404). Contact your administrator.',
  'endpointAdmin.enrollments.table.id': 'ID',
  'endpointAdmin.enrollments.table.note': 'Note',
  'endpointAdmin.enrollments.table.status': 'Status',
  'endpointAdmin.enrollments.table.requestedBy': 'Requested by',
  'endpointAdmin.enrollments.table.expiresAt': 'Expires',
  'endpointAdmin.enrollments.table.consumedAt': 'Consumed',
  'endpointAdmin.enrollments.table.deviceId': 'Device',
  'endpointAdmin.enrollments.dialog.title': 'Create new enrollment',
  'endpointAdmin.enrollments.dialog.newDeviceOnlyHelp':
    'Creates a one-time enrollment for the initial setup of a new device.',
  'endpointAdmin.enrollments.dialog.existingDeviceRecoveryHelp':
    'Use this only to repair an old or broken agent that cannot receive commands and re-enroll it under the same device identity. Use All Devices > Operations for healthy devices.',
  'endpointAdmin.enrollments.dialog.targetLabel': 'Enrollment target',
  'endpointAdmin.enrollments.dialog.targetNew': 'New device',
  'endpointAdmin.enrollments.dialog.targetExisting': 'Repair / re-enroll existing device',
  'endpointAdmin.enrollments.dialog.deviceLabel': 'Target device',
  'endpointAdmin.enrollments.dialog.devicePlaceholder': 'Select a device',
  'endpointAdmin.enrollments.dialog.devicesLoading': 'Loading devices…',
  'endpointAdmin.enrollments.dialog.devicesError': 'Could not load devices.',
  'endpointAdmin.enrollments.dialog.devicesEmpty': 'No enrolled device is eligible for repair.',
  'endpointAdmin.enrollments.dialog.expiresLabel': 'Expires in (minutes)',
  'endpointAdmin.enrollments.dialog.noteLabel': 'Note (optional)',
  'endpointAdmin.enrollments.dialog.cancel': 'Cancel',
  'endpointAdmin.enrollments.dialog.submit': 'Create',
  'endpointAdmin.enrollments.dialog.submitting': 'Creating…',
  'endpointAdmin.enrollments.dialog.close': 'Close',
  'endpointAdmin.enrollments.dialog.forbiddenTitle': 'Forbidden',
  'endpointAdmin.enrollments.dialog.forbiddenBody':
    'Creating enrollments requires MANAGER permission. Contact your administrator.',
  'endpointAdmin.enrollments.dialog.errorExpiresRange':
    'Expiration must be between 1 and 10080 minutes (7 days).',
  'endpointAdmin.enrollments.dialog.errorNoteLength': 'Note must not exceed 512 characters.',
  'endpointAdmin.enrollments.dialog.errorDeviceRequired': 'Select the device to renew.',
  'endpointAdmin.enrollments.dialog.errorDeviceMismatch':
    'The server token target did not match the request. The token was hidden for safety; retry.',
  'endpointAdmin.enrollments.dialog.errorGeneric': 'Could not create the enrollment. Please retry.',
  'endpointAdmin.enrollments.modal.title': 'Enrollment token (reveal once)',
  'endpointAdmin.enrollments.modal.warning':
    'This token is shown only now. After closing this dialog it cannot be retrieved. Copy it to a secure place or paste the install snippet on the target host now.',
  'endpointAdmin.enrollments.modal.renewalWarning':
    'This one-time recovery is bound to the selected existing device. For a healthy agent, close this dialog and use the browser-managed update or TPM renewal action under All Devices > Operations.',
  'endpointAdmin.enrollments.modal.enterpriseTitle': 'Recommended installation path',
  'endpointAdmin.enrollments.modal.enterpriseInstallHelp':
    'Download the signed agent package and deploy it to the target through your organization’s Intune, GPO, or SCCM process. Windows elevation is required; a browser cannot silently run administrator code on a remote computer.',
  'endpointAdmin.enrollments.modal.enterpriseRecoveryHelp':
    'Repair an old or command-unreachable agent in place with the signed package through your organization’s Intune, GPO, or SCCM process. Do not use this recovery path for a healthy agent.',
  'endpointAdmin.enrollments.modal.downloadPackage': 'Download signed agent package',
  'endpointAdmin.enrollments.modal.packagePreparing': 'Verifying the current signed package…',
  'endpointAdmin.enrollments.modal.breakGlassLabel':
    'Advanced break-glass: Administrator PowerShell',
  'endpointAdmin.enrollments.modal.breakGlassHelp':
    'Open only when enterprise deployment is unavailable and you are present at the target Windows device. This manual path is not the primary product flow; it requires Windows elevation and local operator responsibility.',
  'endpointAdmin.enrollments.modal.tokenLabel': 'Token',
  'endpointAdmin.enrollments.modal.oneCommandLabel':
    'One-command install (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.oneCommandHelp':
    'Valid for the current agent release. Paste it into an Administrator PowerShell; if the install fails on the hash, generate a new token.',
  'endpointAdmin.enrollments.modal.renewalCommandLabel':
    'TPM / certificate renewal (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.renewalCommandHelp':
    'Uses the installed agent to renew TPM identity for the selected device, restarts the service, and clears sensitive process environment variables afterward.',
  'endpointAdmin.enrollments.modal.repairCommandLabel':
    'Repair / update agent (Administrator PowerShell)',
  'endpointAdmin.enrollments.modal.repairCommandHelp':
    'Repairs an old or unverified agent in place with the current signed package. After it succeeds, create a new token on this page for TPM/certificate renewal.',
  'endpointAdmin.enrollments.modal.oneCommandLoading': 'Preparing install command…',
  'endpointAdmin.enrollments.modal.oneCommandError':
    'Couldn’t fetch current package info; the trusted one-command can’t be generated now. Retry, or use the manual steps below.',
  'endpointAdmin.enrollments.modal.retry': 'Retry',
  'endpointAdmin.enrollments.modal.manualLabel': 'Manual install (advanced)',
  'endpointAdmin.enrollments.modal.manualHelp':
    'If you already downloaded and extracted the package (EndpointAgent.zip), run this from the extracted folder in an Administrator PowerShell.',
  'endpointAdmin.enrollments.modal.expiresLabel': 'Expires',
  'endpointAdmin.enrollments.modal.copy': 'Copy',
  'endpointAdmin.enrollments.modal.copied': 'Copied ✓',
  'endpointAdmin.enrollments.modal.close': 'Close',
  // WEB-013 — Hardware inventory tab (Faz 22.5.2 / 22.5.5)
  'endpointAdmin.drawer.inventory.hardware.title': 'Hardware Inventory',
  'endpointAdmin.drawer.inventory.hardware.empty':
    'No hardware inventory has been collected for this device yet. Trigger it from the Operations tab via "Collect inventory now".',
  'endpointAdmin.drawer.inventory.hardware.summary.cpu': 'CPU',
  'endpointAdmin.drawer.inventory.hardware.summary.ram': 'Memory',
  'endpointAdmin.drawer.inventory.hardware.summary.os': 'Operating System',
  'endpointAdmin.drawer.inventory.hardware.summary.bios': 'BIOS',
  'endpointAdmin.drawer.inventory.hardware.summary.manufacturer': 'Manufacturer / Model',
  'endpointAdmin.drawer.inventory.hardware.summary.domain': 'Domain',
  'endpointAdmin.drawer.inventory.hardware.summary.workgroup': 'Workgroup',
  'endpointAdmin.drawer.inventory.hardware.summary.lastBoot': 'Last boot',
  'endpointAdmin.drawer.inventory.hardware.summary.collectedAt': 'Collected at',
  'endpointAdmin.drawer.inventory.hardware.disks.title': 'Disks',
  'endpointAdmin.drawer.inventory.hardware.disks.empty': 'No disks reported.',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.devicePath': 'Path',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.model': 'Model',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.mediaType': 'Media',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.busType': 'Bus',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.capacity': 'Capacity',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.free': 'Free',
  'endpointAdmin.drawer.inventory.hardware.disks.columns.removable': 'Removable',
  'endpointAdmin.drawer.inventory.hardware.nics.title': 'Network Interfaces',
  'endpointAdmin.drawer.inventory.hardware.nics.empty': 'No network interfaces reported.',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.name': 'Interface',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.mac': 'MAC',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.ips': 'IP addresses',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.type': 'Type',
  'endpointAdmin.drawer.inventory.hardware.nics.columns.linkState': 'Link',
  'endpointAdmin.drawer.inventory.hardware.probeErrors.title': 'Probe errors',
  'endpointAdmin.drawer.inventory.hardware.history.title': 'Snapshot history',
  'endpointAdmin.drawer.inventory.hardware.history.empty': 'No history snapshots yet.',
  'endpointAdmin.drawer.inventory.hardware.history.prev': 'Previous',
  'endpointAdmin.drawer.inventory.hardware.history.next': 'Next',
  'endpointAdmin.drawer.inventory.hardware.history.pageInfo': 'Page',
  // Device health (AG-033) — Faz 22.5 second wave
  'endpointAdmin.drawer.deviceHealth.title': 'Device Health',
  'endpointAdmin.drawer.deviceHealth.loading': 'Loading device health…',
  'endpointAdmin.drawer.deviceHealth.error': 'Failed to load device health.',
  'endpointAdmin.drawer.deviceHealth.forbidden':
    'You do not have permission to view this device’s health.',
  'endpointAdmin.drawer.deviceHealth.empty':
    'No device-health data has been collected for this device yet. Trigger it from the Operations tab via "Collect inventory now".',
  'endpointAdmin.drawer.deviceHealth.unsupported':
    'Device-health probe is not supported on this device (non-Windows runtime).',
  'endpointAdmin.drawer.deviceHealth.incomplete':
    'Evidence incomplete: the health probe did not complete. See the probe errors below; the values are not trustworthy.',
  'endpointAdmin.drawer.deviceHealth.disks.title': 'Disks',
  'endpointAdmin.drawer.deviceHealth.disks.empty': 'No fixed disks reported.',
  'endpointAdmin.drawer.deviceHealth.disks.lowDisk': 'Low disk',
  'endpointAdmin.drawer.deviceHealth.disks.ok': 'OK',
  'endpointAdmin.drawer.deviceHealth.disks.anyLowDisk': 'Low-disk warning',
  'endpointAdmin.drawer.deviceHealth.disks.truncated': 'Disk list truncated',
  'endpointAdmin.drawer.deviceHealth.disks.columns.driveLetter': 'Drive',
  'endpointAdmin.drawer.deviceHealth.disks.columns.freePercent': 'Free %',
  'endpointAdmin.drawer.deviceHealth.disks.columns.free': 'Free',
  'endpointAdmin.drawer.deviceHealth.disks.columns.total': 'Total',
  'endpointAdmin.drawer.deviceHealth.disks.columns.status': 'Status',
  'endpointAdmin.drawer.deviceHealth.memory.title': 'Memory',
  'endpointAdmin.drawer.deviceHealth.memory.usedPercent': 'Used %',
  'endpointAdmin.drawer.deviceHealth.memory.highPressure': 'High pressure',
  'endpointAdmin.drawer.deviceHealth.uptime.title': 'Uptime',
  'endpointAdmin.drawer.deviceHealth.uptime.days': 'Days',
  'endpointAdmin.drawer.deviceHealth.uptime.longUptime': 'Long uptime',
  'endpointAdmin.drawer.deviceHealth.uptime.lastBoot': 'Last boot',
  'endpointAdmin.drawer.deviceHealth.meta.sourceUsed': 'Source',
  'endpointAdmin.drawer.deviceHealth.meta.probeDuration': 'Probe duration',
  'endpointAdmin.drawer.deviceHealth.probeErrors.title': 'Probe errors',
  'endpointAdmin.drawer.deviceHealth.history.title': 'Snapshot history',
  'endpointAdmin.drawer.deviceHealth.history.empty': 'No history snapshots yet.',
  'endpointAdmin.drawer.deviceHealth.history.prev': 'Previous',
  'endpointAdmin.drawer.deviceHealth.history.next': 'Next',
  'endpointAdmin.drawer.deviceHealth.history.pageInfo': 'Page',
  'endpointAdmin.drawer.deviceHealth.history.memShort': 'mem',
  'endpointAdmin.drawer.deviceHealth.history.disksShort': 'disks',
  // AG-036 — Outdated software (Faz 22.5 Track C)
  'endpointAdmin.drawer.outdatedSoftware.title': 'Outdated Software',
  'endpointAdmin.drawer.outdatedSoftware.loading': 'Loading outdated software…',
  'endpointAdmin.drawer.outdatedSoftware.error': 'Failed to load outdated software.',
  'endpointAdmin.drawer.outdatedSoftware.forbidden':
    'You do not have permission to view this device’s outdated software.',
  'endpointAdmin.drawer.outdatedSoftware.empty':
    'No outdated-software data has been collected for this device yet. Trigger it from the Operations tab via "Collect inventory now".',
  'endpointAdmin.drawer.outdatedSoftware.unsupported':
    'Outdated-software probe is not supported on this device (non-Windows runtime).',
  'endpointAdmin.drawer.outdatedSoftware.incomplete':
    'Evidence incomplete: the software probe did not complete. See the probe errors below; the list is not trustworthy.',
  'endpointAdmin.drawer.outdatedSoftware.packages.title': 'Upgradeable packages',
  'endpointAdmin.drawer.outdatedSoftware.packages.upgradeable': 'upgradeable',
  'endpointAdmin.drawer.outdatedSoftware.packages.empty': 'No upgradeable packages.',
  'endpointAdmin.drawer.outdatedSoftware.packages.possiblyTruncated': 'List possibly truncated',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.packageId': 'Package',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.installedVersion': 'Installed',
  'endpointAdmin.drawer.outdatedSoftware.packages.columns.availableVersion': 'Available',
  'endpointAdmin.drawer.outdatedSoftware.meta.sourceUsed': 'Source',
  'endpointAdmin.drawer.outdatedSoftware.meta.probeDuration': 'Probe duration',
  'endpointAdmin.drawer.outdatedSoftware.probeErrors.title': 'Probe errors',
  'endpointAdmin.drawer.outdatedSoftware.history.title': 'Snapshot history',
  'endpointAdmin.drawer.outdatedSoftware.history.empty': 'No history snapshots yet.',
  'endpointAdmin.drawer.outdatedSoftware.history.prev': 'Previous',
  'endpointAdmin.drawer.outdatedSoftware.history.next': 'Next',
  'endpointAdmin.drawer.outdatedSoftware.history.pageInfo': 'Page',
  'endpointAdmin.drawer.outdatedSoftware.history.upgradeableShort': 'upgradeable',
  'endpointAdmin.drawer.outdatedSoftware.history.incompleteShort': 'incomplete',
  'endpointAdmin.drawer.outdatedSoftware.history.truncatedShort': 'possibly truncated',
  // AG-037 — Hotfix posture (Faz 22.5 Track C, WEB-014G)
  'endpointAdmin.drawer.hotfixPosture.title': 'Windows Update / Hotfix Posture',
  'endpointAdmin.drawer.hotfixPosture.loading': 'Loading hotfix posture…',
  'endpointAdmin.drawer.hotfixPosture.error': 'Failed to load hotfix posture.',
  'endpointAdmin.drawer.hotfixPosture.forbidden':
    "You do not have permission to view this device's hotfix posture.",
  'endpointAdmin.drawer.hotfixPosture.empty':
    'No hotfix posture snapshot has been ingested for this device yet. Trigger it from the Operations tab via COLLECT_INVENTORY with payload includeHotfixPosture:true.',
  'endpointAdmin.drawer.hotfixPosture.unsupported':
    'Hotfix posture probe is not supported on this device (non-Windows runtime).',
  'endpointAdmin.drawer.hotfixPosture.incomplete':
    'Evidence incomplete: the hotfix probe did not complete. See the probe errors below; the list is not trustworthy.',
  'endpointAdmin.drawer.hotfixPosture.meta.installedSource': 'Installed source',
  'endpointAdmin.drawer.hotfixPosture.meta.pendingSource': 'Pending source',
  'endpointAdmin.drawer.hotfixPosture.meta.healthSource': 'Health source',
  'endpointAdmin.drawer.hotfixPosture.meta.collectedAt': 'Collected at',
  'endpointAdmin.drawer.hotfixPosture.installed.title': 'Installed hotfixes',
  'endpointAdmin.drawer.hotfixPosture.installed.empty': 'No installed-hotfix data.',
  'endpointAdmin.drawer.hotfixPosture.installed.truncated': 'List possibly truncated',
  'endpointAdmin.drawer.hotfixPosture.installed.col.kbId': 'KB ID',
  'endpointAdmin.drawer.hotfixPosture.installed.col.installedOn': 'Installed on',
  'endpointAdmin.drawer.hotfixPosture.installed.col.description': 'Description',
  'endpointAdmin.drawer.hotfixPosture.pending.title': 'Pending updates',
  'endpointAdmin.drawer.hotfixPosture.pending.empty': 'No pending updates.',
  'endpointAdmin.drawer.hotfixPosture.pending.truncated': 'List possibly truncated',
  'endpointAdmin.drawer.hotfixPosture.pending.col.kbIds': 'KB IDs',
  'endpointAdmin.drawer.hotfixPosture.pending.col.primaryCategory': 'Category',
  'endpointAdmin.drawer.hotfixPosture.pending.col.severity': 'Severity',
  'endpointAdmin.drawer.hotfixPosture.byCategory.title': 'Category breakdown (full count)',
  'endpointAdmin.drawer.hotfixPosture.health.title': 'Agent health',
  'endpointAdmin.drawer.hotfixPosture.health.unknown': 'Unknown',
  'endpointAdmin.drawer.hotfixPosture.health.enabled': 'Enabled',
  'endpointAdmin.drawer.hotfixPosture.health.disabled': 'Disabled',
  'endpointAdmin.drawer.hotfixPosture.health.wua': 'Windows Update service',
  'endpointAdmin.drawer.hotfixPosture.health.bits': 'BITS service',
  'endpointAdmin.drawer.hotfixPosture.health.lastDetect': 'Last detect',
  'endpointAdmin.drawer.hotfixPosture.health.lastInstall': 'Last install',
  'endpointAdmin.drawer.hotfixPosture.health.autoUpdatePolicy': 'AU policy enabled',
  'endpointAdmin.drawer.hotfixPosture.health.autoUpdateEffective': 'AU effective (incl. service)',
  'endpointAdmin.drawer.hotfixPosture.health.notificationLevel': 'AUOptions level',
  'endpointAdmin.drawer.hotfixPosture.health.notificationLevel.unrecognized': 'unrecognized',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.1': 'Notify before download',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.2': 'Notify before install',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.3': 'Auto download, notify install',
  'endpointAdmin.drawer.hotfixPosture.health.auOptions.4': 'Auto download and schedule install',
  'endpointAdmin.drawer.hotfixPosture.probeErrors.title': 'Probe errors',
  'endpointAdmin.drawer.hotfixPosture.history.title': 'Snapshot history',
  'endpointAdmin.drawer.hotfixPosture.history.empty': 'No history snapshots yet.',
  'endpointAdmin.drawer.hotfixPosture.history.col.collectedAt': 'Date',
  'endpointAdmin.drawer.hotfixPosture.history.col.installedCount': 'Installed',
  'endpointAdmin.drawer.hotfixPosture.history.col.pendingTotal': 'Pending',
  'endpointAdmin.drawer.hotfixPosture.history.col.probeErrors': 'Errors',
  'endpointAdmin.drawer.hotfixPosture.history.col.flags': 'Flags',
  'endpointAdmin.drawer.hotfixPosture.history.stored': 'stored',
  'endpointAdmin.drawer.hotfixPosture.history.storedAria':
    'persisted child row count (truncation gap)',
  'endpointAdmin.drawer.hotfixPosture.history.flag.unsupported': 'unsupported',
  'endpointAdmin.drawer.hotfixPosture.history.flag.incomplete': 'incomplete',
  'endpointAdmin.drawer.hotfixPosture.history.flag.truncatedInstalled': 'installed truncated',
  'endpointAdmin.drawer.hotfixPosture.history.flag.truncatedPending': 'pending truncated',
  // AG-038 Agent Diagnostics tab — Codex 019e833d iter-2 must_fix #1
  'endpointAdmin.drawer.diagnostics.title': 'Agent Diagnostics',
  'endpointAdmin.drawer.diagnostics.subtitle':
    "The agent's most recent self-diagnostics snapshot (read-only).",
  'endpointAdmin.drawer.diagnostics.loading': 'Loading diagnostics…',
  'endpointAdmin.drawer.diagnostics.error': 'Could not load diagnostics.',
  'endpointAdmin.drawer.diagnostics.forbidden':
    'You do not have permission to view diagnostics (endpoint-admin / can_view).',
  'endpointAdmin.drawer.diagnostics.empty':
    'No diagnostics snapshot for this device yet. To trigger the agent, send a COLLECT_INVENTORY command from the Operations tab with the `includeDiagnostics:true` payload bit.',
  'endpointAdmin.drawer.diagnostics.unsupported':
    'Agent self-diagnostics is not supported on this runtime (non-Windows).',
  'endpointAdmin.drawer.diagnostics.incomplete':
    'Agent evidence is incomplete — the self-diagnostics probe did not finish. Connectivity signals are not trustworthy; the probe errors below explain why.',
  'endpointAdmin.drawer.diagnostics.staleArg':
    'This view shows a stale result from a different device. Please re-open the drawer.',
  'endpointAdmin.drawer.diagnostics.meta.heading': 'Agent Metadata',
  'endpointAdmin.drawer.diagnostics.meta.agentVersion': 'Agent Version',
  'endpointAdmin.drawer.diagnostics.meta.configHash': 'Config Hash',
  'endpointAdmin.drawer.diagnostics.meta.collectedAt': 'Collected at',
  'endpointAdmin.drawer.diagnostics.meta.probeDuration': 'Probe Duration',
  'endpointAdmin.drawer.diagnostics.connectivity.heading': 'Connectivity Signals',
  'endpointAdmin.drawer.diagnostics.connectivity.lastPollLatency': 'Last poll latency',
  'endpointAdmin.drawer.diagnostics.connectivity.lastPollLatencyUnit': 'ms',
  'endpointAdmin.drawer.diagnostics.connectivity.dns': 'Backend DNS',
  'endpointAdmin.drawer.diagnostics.connectivity.tls': 'Backend TLS',
  'endpointAdmin.drawer.diagnostics.badge.reachable': 'Reachable',
  'endpointAdmin.drawer.diagnostics.badge.unreachable': 'Unreachable',
  'endpointAdmin.drawer.diagnostics.badge.valid': 'Valid',
  'endpointAdmin.drawer.diagnostics.badge.invalid': 'Invalid',
  'endpointAdmin.drawer.diagnostics.badge.unknown': 'Unknown',
  'endpointAdmin.drawer.diagnostics.lastError.heading': 'Last Error',
  'endpointAdmin.drawer.diagnostics.lastError.occurredAt': 'Occurred at',
  'endpointAdmin.drawer.diagnostics.lastError.code': 'Error Code',
  'endpointAdmin.drawer.diagnostics.lastError.summary': 'Summary',
  'endpointAdmin.drawer.diagnostics.probeErrors.heading': 'Probe Errors',
  'endpointAdmin.drawer.diagnostics.probeErrors.empty': 'No probe errors recorded.',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.code': 'Code',
  'endpointAdmin.drawer.diagnostics.probeErrors.col.summary': 'Summary',
  // AG-039 Services tab — DICT_EN parity per Codex 019e8389 must_fix #4
  'endpointAdmin.drawer.services.title': 'Critical Services',
  'endpointAdmin.drawer.services.subtitle':
    "The agent's most recent scan of 6 critical Windows services (read-only).",
  'endpointAdmin.drawer.services.loading': 'Loading services…',
  'endpointAdmin.drawer.services.error': 'Could not load services.',
  'endpointAdmin.drawer.services.forbidden':
    'You do not have permission to view services (endpoint-admin / can_view).',
  'endpointAdmin.drawer.services.empty':
    'No services snapshot for this device yet. To trigger the agent, send a COLLECT_INVENTORY command from the Operations tab with the `includeServices:true` payload bit.',
  'endpointAdmin.drawer.services.unsupported':
    'Service inventory is not supported on this runtime (non-Windows).',
  'endpointAdmin.drawer.services.incomplete':
    'Agent evidence is incomplete — the services probe did not finish. The table below is hidden; the probe errors explain why.',
  'endpointAdmin.drawer.services.staleArg':
    'This view shows a stale result from a different device. Please re-open the drawer.',
  'endpointAdmin.drawer.services.meta.heading': 'Scan Metadata',
  'endpointAdmin.drawer.services.meta.collectedAt': 'Collected at',
  'endpointAdmin.drawer.services.meta.probeDuration': 'Probe Duration',
  'endpointAdmin.drawer.services.table.heading': 'Service Status',
  'endpointAdmin.drawer.services.table.col.name': 'Service',
  'endpointAdmin.drawer.services.table.col.present': 'Installed',
  'endpointAdmin.drawer.services.table.col.state': 'Runtime State',
  'endpointAdmin.drawer.services.table.col.startupMode': 'Startup',
  'endpointAdmin.drawer.services.present.true': 'Yes',
  'endpointAdmin.drawer.services.present.false': 'No',
  'endpointAdmin.drawer.services.present.unknown': '—',
  'endpointAdmin.drawer.services.state.RUNNING': 'Running',
  'endpointAdmin.drawer.services.state.STOPPED': 'Stopped',
  'endpointAdmin.drawer.services.state.DISABLED': 'Disabled',
  'endpointAdmin.drawer.services.state.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.services.startupMode.AUTO': 'Auto',
  'endpointAdmin.drawer.services.startupMode.AUTO_DELAYED': 'Auto (delayed)',
  'endpointAdmin.drawer.services.startupMode.MANUAL': 'Manual',
  'endpointAdmin.drawer.services.startupMode.DISABLED': 'Disabled',
  'endpointAdmin.drawer.services.startupMode.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.services.probeErrors.heading': 'Probe Errors',
  'endpointAdmin.drawer.services.probeErrors.empty': 'No probe errors recorded.',
  'endpointAdmin.drawer.services.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.services.probeErrors.col.code': 'Code',
  'endpointAdmin.drawer.services.probeErrors.col.serviceName': 'Service',
  'endpointAdmin.drawer.services.probeErrors.col.summary': 'Summary',
  // AG-040 Startup + Exposure tab — DICT_EN parity
  'endpointAdmin.drawer.startupExposure.title': 'Startup + Exposure',
  'endpointAdmin.drawer.startupExposure.subtitle':
    "The agent's most recent 10-slot startup autorun list + RDP / Windows Firewall event-log exposure summary (read-only).",
  'endpointAdmin.drawer.startupExposure.loading': 'Loading exposure information…',
  'endpointAdmin.drawer.startupExposure.error': 'Could not load exposure information.',
  'endpointAdmin.drawer.startupExposure.forbidden':
    'You do not have permission to view exposure information (endpoint-admin / can_view).',
  'endpointAdmin.drawer.startupExposure.empty':
    'No exposure snapshot for this device yet. To trigger the agent, send a COLLECT_INVENTORY command from the Operations tab with the `includeStartupExposure:true` payload bit.',
  'endpointAdmin.drawer.startupExposure.unsupported':
    'Not supported on this runtime (non-Windows).',
  'endpointAdmin.drawer.startupExposure.incomplete':
    'Agent evidence is incomplete — the startup-exposure probe did not finish. The table below is hidden; the probe errors explain why.',
  'endpointAdmin.drawer.startupExposure.redactionBanner':
    'Some startup entry names were hidden because they matched a forbidden value pattern (path / executable extension / GUID / SID) — see the probe errors below. The scan succeeded; the rows shown are observed, policy-passed entries.',
  'endpointAdmin.drawer.startupExposure.staleArg':
    'This view shows a stale result from a different device. Please re-open the drawer.',
  'endpointAdmin.drawer.startupExposure.meta.heading': 'Scan Metadata',
  'endpointAdmin.drawer.startupExposure.meta.collectedAt': 'Collected at',
  'endpointAdmin.drawer.startupExposure.meta.probeDuration': 'Probe Duration',
  'endpointAdmin.drawer.startupExposure.exposure.heading': 'Exposure Summary',
  'endpointAdmin.drawer.startupExposure.exposure.rdp': 'Remote Desktop (RDP)',
  'endpointAdmin.drawer.startupExposure.exposure.firewallEventLog': 'Firewall Event Log',
  'endpointAdmin.drawer.startupExposure.badge.enabled': 'Enabled',
  'endpointAdmin.drawer.startupExposure.badge.disabled': 'Disabled',
  'endpointAdmin.drawer.startupExposure.badge.unknown': 'Unknown',
  'endpointAdmin.drawer.startupExposure.table.heading': 'Startup Entries',
  'endpointAdmin.drawer.startupExposure.table.empty': 'No startup entries.',
  'endpointAdmin.drawer.startupExposure.table.col.name': 'Name',
  'endpointAdmin.drawer.startupExposure.table.col.location': 'Location',
  'endpointAdmin.drawer.startupExposure.table.col.enabled': 'Enabled',
  'endpointAdmin.drawer.startupExposure.table.col.probeOrigin': 'Source',
  'endpointAdmin.drawer.startupExposure.location.HKLM_RUN': 'HKLM Run',
  'endpointAdmin.drawer.startupExposure.location.HKLM_RUNONCE': 'HKLM RunOnce',
  'endpointAdmin.drawer.startupExposure.location.HKLM_WOW6432_RUN': 'HKLM WOW64 Run',
  'endpointAdmin.drawer.startupExposure.location.HKCU_RUN': 'HKCU Run',
  'endpointAdmin.drawer.startupExposure.location.HKCU_RUNONCE': 'HKCU RunOnce',
  'endpointAdmin.drawer.startupExposure.location.STARTUP_FOLDER_COMMON': 'Common Startup Folder',
  'endpointAdmin.drawer.startupExposure.location.STARTUP_FOLDER_USER': 'User Startup Folder',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:ROOT': 'Task Scheduler (Root)',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:MICROSOFT_WINDOWS':
    'Task Scheduler (MS Windows)',
  'endpointAdmin.drawer.startupExposure.location.TASK_SCHEDULER:CUSTOM': 'Task Scheduler (Custom)',
  'endpointAdmin.drawer.startupExposure.probeOrigin.REGISTRY': 'Registry',
  'endpointAdmin.drawer.startupExposure.probeOrigin.SCHEDULED_TASK': 'Task Scheduler',
  'endpointAdmin.drawer.startupExposure.enabled.true': 'Yes',
  'endpointAdmin.drawer.startupExposure.enabled.false': 'No',
  'endpointAdmin.drawer.startupExposure.enabled.unknown': '—',
  'endpointAdmin.drawer.startupExposure.probeErrors.heading': 'Probe Errors',
  'endpointAdmin.drawer.startupExposure.probeErrors.empty': 'No probe errors recorded.',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.rowOrdinal': '#',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.code': 'Code',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.source': 'Source',
  'endpointAdmin.drawer.startupExposure.probeErrors.col.summary': 'Summary',
  // AG-041 — Application Control (WDAC + AppLocker) tab
  'endpointAdmin.drawer.appControl.loading': 'Loading application control evidence…',
  'endpointAdmin.drawer.appControl.error': 'Could not load application control evidence.',
  'endpointAdmin.drawer.appControl.forbidden':
    'You do not have permission to view application control.',
  'endpointAdmin.drawer.appControl.empty': 'No application control snapshot for this device yet.',
  'endpointAdmin.drawer.appControl.emptyHint':
    'Trigger a COLLECT_INVENTORY command with includeAppControl:true from the "Operations" tab to populate this view.',
  'endpointAdmin.drawer.appControl.staleWarning':
    'Displayed snapshot belongs to a different device — close and reopen the drawer.',
  'endpointAdmin.drawer.appControl.failClosed.notice':
    'Probe incomplete or platform unsupported; probe-error rows below remain as evidence.',
  'endpointAdmin.drawer.appControl.meta.collectedAt': 'Collected At',
  'endpointAdmin.drawer.appControl.meta.probeDurationMs': 'Probe Duration',
  'endpointAdmin.drawer.appControl.wdac.title': 'WDAC (Windows Defender Application Control)',
  'endpointAdmin.drawer.appControl.wdac.mode.OFF': 'Off',
  'endpointAdmin.drawer.appControl.wdac.mode.AUDIT': 'Audit',
  'endpointAdmin.drawer.appControl.wdac.mode.ENFORCE': 'Enforce',
  'endpointAdmin.drawer.appControl.wdac.mode.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.appControl.wdac.bootEnforcement': 'Boot Enforcement',
  'endpointAdmin.drawer.appControl.wdac.cipPolicyCount': 'Active CIP Policy Count',
  'endpointAdmin.drawer.appControl.wdac.legacySipolicy': 'Legacy SIPolicy.p7b',
  'endpointAdmin.drawer.appControl.wdac.multiPolicyMode': 'Multi-policy Mode',
  'endpointAdmin.drawer.appControl.appLocker.title': 'AppLocker',
  'endpointAdmin.drawer.appControl.appLocker.mode.NOT_CONFIGURED': 'Not configured',
  'endpointAdmin.drawer.appControl.appLocker.mode.AUDIT_ONLY': 'Audit only',
  'endpointAdmin.drawer.appControl.appLocker.mode.ENFORCE': 'Enforce',
  'endpointAdmin.drawer.appControl.appLocker.mode.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.state': 'AppIDSvc State',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startup': 'AppIDSvc Startup',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.present': 'AppIDSvc Present',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.RUNNING': 'Running',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.STOPPED': 'Stopped',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.DISABLED': 'Disabled',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.stateValue.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.AUTO': 'Auto',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.AUTO_DELAYED': 'Auto (Delayed)',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.MANUAL': 'Manual',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.DISABLED': 'Disabled',
  'endpointAdmin.drawer.appControl.appLocker.appIdSvc.startupValue.UNKNOWN': 'Unknown',
  'endpointAdmin.drawer.appControl.bool.true': 'Yes',
  'endpointAdmin.drawer.appControl.bool.false': 'No',
  'endpointAdmin.drawer.appControl.bool.null': '—',
  'endpointAdmin.drawer.appControl.probeErrors.title': 'Probe Errors',
  'endpointAdmin.drawer.appControl.probeErrors.col.code': 'Code',
  'endpointAdmin.drawer.appControl.probeErrors.col.source': 'Source',
  'endpointAdmin.drawer.appControl.probeErrors.col.summary': 'Summary',
  // BE-024 — Software-Inventory Diff tab (Faz 22.5 P2-A)
  'endpointAdmin.drawer.softwareDiff.loading': 'Loading software change evidence…',
  'endpointAdmin.drawer.softwareDiff.error': 'Could not load software change evidence.',
  'endpointAdmin.drawer.softwareDiff.forbidden':
    'You do not have permission to view software changes.',
  'endpointAdmin.drawer.softwareDiff.staleWarning':
    'Displayed change set belongs to a different device — close and reopen the drawer.',
  'endpointAdmin.drawer.softwareDiff.status.OK': 'Two captures compared',
  'endpointAdmin.drawer.softwareDiff.status.NO_CHANGE': 'No change since previous capture',
  'endpointAdmin.drawer.softwareDiff.status.INSUFFICIENT_HISTORY':
    'Only one capture so far (need two to compare)',
  'endpointAdmin.drawer.softwareDiff.status.NO_HISTORY':
    'No software-inventory captures on file for this device',
  'endpointAdmin.drawer.softwareDiff.window.from': 'Previous snapshot',
  'endpointAdmin.drawer.softwareDiff.window.to': 'Latest snapshot',
  'endpointAdmin.drawer.softwareDiff.counts.added': 'Added',
  'endpointAdmin.drawer.softwareDiff.counts.removed': 'Removed',
  'endpointAdmin.drawer.softwareDiff.counts.versionChanged': 'Version-changed',
  'endpointAdmin.drawer.softwareDiff.added.title': 'Newly Added Software',
  'endpointAdmin.drawer.softwareDiff.removed.title': 'Removed Software',
  'endpointAdmin.drawer.softwareDiff.versionChanged.title': 'Version Changes',
  'endpointAdmin.drawer.softwareDiff.col.displayName': 'Display Name',
  'endpointAdmin.drawer.softwareDiff.col.publisher': 'Publisher',
  'endpointAdmin.drawer.softwareDiff.col.fromVersion': 'From Version',
  'endpointAdmin.drawer.softwareDiff.col.toVersion': 'To Version',
  // BE-024b — Outdated-Software Diff tab (Faz 22.5 P2-A slice-3b)
  'endpointAdmin.drawer.outdatedSoftwareDiff.loading': 'Loading outdated-software change evidence…',
  'endpointAdmin.drawer.outdatedSoftwareDiff.error':
    'Could not load outdated-software change evidence.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.forbidden':
    'You do not have permission to view outdated-software changes.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.staleWarning':
    'Displayed change set belongs to a different device — close and reopen the drawer.',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.OK': 'Two snapshots compared',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.NO_CHANGE':
    'No package-level change since previous snapshot',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.INSUFFICIENT_HISTORY':
    'Only one snapshot so far (need two to compare)',
  'endpointAdmin.drawer.outdatedSoftwareDiff.status.NO_HISTORY':
    'No outdated-software snapshots on file for this device',
  'endpointAdmin.drawer.outdatedSoftwareDiff.window.from': 'Previous snapshot',
  'endpointAdmin.drawer.outdatedSoftwareDiff.window.to': 'Latest snapshot',
  'endpointAdmin.drawer.outdatedSoftwareDiff.truncation.notice':
    '* Snapshot may have been truncated at capture (package list may be incomplete).',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.added': 'Added',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.removed': 'Removed',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.versionChanged': 'Installed-version changed',
  'endpointAdmin.drawer.outdatedSoftwareDiff.counts.availableVersionBumped':
    'New upstream version available',
  'endpointAdmin.drawer.outdatedSoftwareDiff.added.title': 'Newly Outdated Packages',
  'endpointAdmin.drawer.outdatedSoftwareDiff.removed.title':
    'No Longer Outdated (removed from list)',
  'endpointAdmin.drawer.outdatedSoftwareDiff.versionChanged.title': 'Installed Version Changes',
  'endpointAdmin.drawer.outdatedSoftwareDiff.availableVersionBumped.title':
    'New Upstream Versions Advertised',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.packageId': 'Package ID',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.installed': 'Installed',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.fromInstalled': 'From Installed',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.toInstalled': 'To Installed',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.fromAvailable': 'From Available',
  'endpointAdmin.drawer.outdatedSoftwareDiff.col.toAvailable': 'To Available',
  // BE-025 — Prohibited-Software finding tab (Faz 22.5 P2-A slice-2)
  'endpointAdmin.drawer.prohibitedSoftware.loading': 'Loading prohibited-software evidence…',
  'endpointAdmin.drawer.prohibitedSoftware.error': 'Could not load prohibited-software evidence.',
  'endpointAdmin.drawer.prohibitedSoftware.forbidden':
    'You do not have permission to view prohibited-software findings.',
  'endpointAdmin.drawer.prohibitedSoftware.staleWarning':
    'Displayed finding set belongs to a different device — close and reopen the drawer.',
  'endpointAdmin.drawer.prohibitedSoftware.status.OK': 'Evaluation persisted',
  'endpointAdmin.drawer.prohibitedSoftware.status.NO_EVALUATION':
    'No compliance evaluation persisted for this device yet',
  'endpointAdmin.drawer.prohibitedSoftware.noEvaluation.notice':
    'No compliance evaluation has run for this device, or the device does not belong to this tenant.',
  'endpointAdmin.drawer.prohibitedSoftware.noFindings.notice':
    'Evaluation ran, no denylist matches detected.',
  'endpointAdmin.drawer.prohibitedSoftware.meta.evaluatedAt': 'Evaluated At',
  'endpointAdmin.drawer.prohibitedSoftware.meta.inventorySnapshotId': 'Inventory Snapshot ID',
  'endpointAdmin.drawer.prohibitedSoftware.findings.title': 'Detected Prohibited Software',
  'endpointAdmin.drawer.prohibitedSoftware.col.ruleId': 'Rule ID',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchType': 'Match Type',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchMode': 'Match Mode',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedName': 'Name',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedPublisher': 'Publisher',
  'endpointAdmin.drawer.prohibitedSoftware.col.matchedVersion': 'Version',
  'endpointAdmin.drawer.detay.hostname': 'Hostname',
  'endpointAdmin.drawer.detay.displayName': 'Display Name',
  'endpointAdmin.drawer.detay.osType': 'Operating System',
  'endpointAdmin.drawer.detay.osVersion': 'OS Version',
  'endpointAdmin.drawer.detay.agentVersion': 'Agent Version',
  'endpointAdmin.drawer.detay.activeUser': 'Active User',
  'endpointAdmin.drawer.detay.deviceId': 'Device ID',
  'endpointAdmin.drawer.detay.tenantId': 'Tenant ID',
  'endpointAdmin.drawer.detay.machineFingerprint': 'Machine Fingerprint',
  'endpointAdmin.drawer.detay.status': 'Status',
  'endpointAdmin.drawer.detay.enrolledAt': 'Enrolled',
  'endpointAdmin.drawer.detay.lastSeenAt': 'Last Seen',
  'endpointAdmin.drawer.detay.createdAt': 'Created',
  'endpointAdmin.drawer.detay.updatedAt': 'Updated',
  'endpointAdmin.drawer.islemler.heading.nonDestructive': 'Quick Actions',
  'endpointAdmin.drawer.islemler.heading.destructive': 'Privileged Actions (Dual Control)',
  'endpointAdmin.drawer.islemler.dualControlNote':
    'These actions require a second administrator to approve; the issuer cannot self-approve.',
  'endpointAdmin.drawer.islemler.offlineHint': 'Device is offline; commands cannot be queued.',
  'endpointAdmin.drawer.islemler.button.COLLECT_INVENTORY': 'Collect Inventory Now',
  'endpointAdmin.drawer.islemler.heading.agentMgmt': 'Agent Management',
  'endpointAdmin.drawer.islemler.button.UPDATE_AGENT': 'Update Agent',
  'endpointAdmin.drawer.islemler.button.RENEW_TPM_CERTIFICATE': 'Renew TPM Certificate',
  'endpointAdmin.drawer.islemler.agentUpdateSuccess':
    'Agent update command queued (ID: {commandId}).',
  'endpointAdmin.drawer.islemler.tpmRenewalSuccess':
    'TPM/certificate renewal command dispatched: {commandId}',
  'endpointAdmin.drawer.islemler.heading.remoteResponse': 'Remote Response',
  'endpointAdmin.drawer.islemler.remoteResponse.open': 'Open Remote Response',
  'endpointAdmin.drawer.islemler.button.LOCK_USER_LOGIN': 'Lock User Login',
  'endpointAdmin.drawer.islemler.button.UNLOCK_USER_LOGIN': 'Unlock User Login',
  'endpointAdmin.drawer.islemler.button.CHANGE_LOCAL_PASSWORD': 'Change Local Password',
  'endpointAdmin.drawer.islemler.button.ROTATE_CREDENTIAL': 'Rotate Credential',
  'endpointAdmin.drawer.islemler.success': 'Command queued (ID: {commandId})',
  'endpointAdmin.drawer.islemler.successPending':
    'Command queued, awaiting second-admin approval (ID: {commandId})',
  'endpointAdmin.drawer.islemler.localPassword.oneTimeTitle': 'One-time local password generated',
  'endpointAdmin.drawer.islemler.localPassword.oneTimeHint':
    'This password is shown only on this screen. The agent can claim the command after second-admin approval.',
  'endpointAdmin.drawer.islemler.error': 'Failed to queue command.',
  'endpointAdmin.drawer.islemler.error403': 'Manager permission required for this action.',
  'endpointAdmin.remoteResponse.heading': 'Remote Response',
  'endpointAdmin.remoteResponse.device': 'Device',
  'endpointAdmin.remoteResponse.lock.closed':
    'Locked: waiting for approval, step-up, consent, and recording.',
  'endpointAdmin.remoteResponse.lock.open': 'Open',
  'endpointAdmin.remoteResponse.gates.heading': 'Gate State',
  'endpointAdmin.remoteResponse.gate.deviceOnline': 'Device online',
  'endpointAdmin.remoteResponse.gate.bridgeConnected': 'Bridge connected',
  'endpointAdmin.remoteResponse.gate.approvalActive': 'Approval active',
  'endpointAdmin.remoteResponse.gate.stepUpVerified': 'Step-up verified',
  'endpointAdmin.remoteResponse.gate.consentActive': 'User consent active',
  'endpointAdmin.remoteResponse.gate.recordingActive': 'Recording active',
  'endpointAdmin.remoteResponse.gate.ok': 'OK',
  'endpointAdmin.remoteResponse.gate.waiting': 'Waiting',
  'endpointAdmin.remoteResponse.mode.heading': 'Mode',
  'endpointAdmin.remoteResponse.mode.operationCatalog': 'Operation Catalog',
  'endpointAdmin.remoteResponse.mode.approvedScript': 'Approved Script',
  'endpointAdmin.remoteResponse.mode.breakGlass': 'Break-glass Terminal',
  'endpointAdmin.remoteResponse.session': 'Session',
  'endpointAdmin.remoteResponse.ttl': 'TTL',
  'endpointAdmin.remoteResponse.phase': 'State',
  'endpointAdmin.remoteResponse.approvedScript.heading': 'Approved Script',
  'endpointAdmin.remoteResponse.approvedScript.script': 'Script',
  'endpointAdmin.remoteResponse.approvedScript.hash': 'SHA-256',
  'endpointAdmin.remoteResponse.terminal.heading': 'Terminal',
  'endpointAdmin.remoteResponse.terminal.input': 'Terminal input',
  'endpointAdmin.remoteResponse.terminal.placeholder': 'Command input enables after gates open.',
  'endpointAdmin.remoteResponse.recording': 'Recording',
  'endpointAdmin.remoteResponse.action.run': 'Run',
  'endpointAdmin.remoteResponse.action.send': 'Send',
  'endpointAdmin.remoteResponse.action.fileTransfer': 'File Transfer',
  'endpointAdmin.remoteResponse.action.clipboard': 'Clipboard',
  'endpointAdmin.remoteResponse.transcript.heading': 'Session Transcript',
  'endpointAdmin.remoteResponse.transcript.empty': 'No transcript.',
  'endpointAdmin.remoteResponse.recording.chain': 'Recording chain',
  'endpointAdmin.remoteResponse.recording.lastEvent': 'Last event',
  'endpointAdmin.remoteResponse.recording.redaction': 'Redaction',
  'endpointAdmin.drawer.audit.empty': 'No audit events for this device yet.',
  // Inventory tab (WEB-011 — BE-020I read-only software inventory view)
  'endpointAdmin.drawer.inventory.empty':
    'No software inventory collected yet. Issue a COLLECT_INVENTORY command from the Actions tab to trigger the first snapshot.',
  'endpointAdmin.drawer.inventory.loading': 'Loading inventory…',
  'endpointAdmin.drawer.inventory.error': 'Failed to load inventory.',
  'endpointAdmin.drawer.inventory.forbidden':
    'You do not have permission to view this device’s inventory.',
  'endpointAdmin.drawer.inventory.appsUnavailable':
    'Only the summary was collected for this device; the application list is not yet available. Run COLLECT_INVENTORY with includeSoftware=true to gather the detailed list.',
  'endpointAdmin.drawer.inventory.summary.appCount': 'App Count',
  'endpointAdmin.drawer.inventory.summary.wingetReady': 'WinGet',
  'endpointAdmin.drawer.inventory.summary.wingetVersion': 'WinGet Version',
  'endpointAdmin.drawer.inventory.summary.appsAvailable': 'Application List',
  'endpointAdmin.drawer.inventory.summary.appsAvailable.yes': 'Available',
  'endpointAdmin.drawer.inventory.summary.appsAvailable.no': 'Summary only',
  'endpointAdmin.drawer.inventory.summary.summaryCollectedAt': 'Summary Collected At',
  'endpointAdmin.drawer.inventory.summary.appsCollectedAt': 'Apps Collected At',
  'endpointAdmin.drawer.inventory.summary.truncated':
    'Warning: the application list was truncated by the device-side size cap; some rows were not transmitted.',
  'endpointAdmin.drawer.inventory.winget.ready': 'Ready',
  'endpointAdmin.drawer.inventory.winget.notReady': 'Not Ready',
  'endpointAdmin.drawer.inventory.winget.unknown': 'Unknown',
  'endpointAdmin.drawer.inventory.filter.q': 'Search app name',
  'endpointAdmin.drawer.inventory.filter.publisher': 'Publisher',
  'endpointAdmin.drawer.inventory.filter.installSource': 'Install Source',
  'endpointAdmin.drawer.inventory.filter.installSource.any': 'All',
  'endpointAdmin.drawer.inventory.col.displayName': 'Application',
  'endpointAdmin.drawer.inventory.col.displayVersion': 'Version',
  'endpointAdmin.drawer.inventory.col.publisher': 'Publisher',
  'endpointAdmin.drawer.inventory.col.installSource': 'Source',
  'endpointAdmin.drawer.inventory.items.empty': 'No applications match the current filter.',
  'endpointAdmin.drawer.inventory.pager.page': 'Page',
  'endpointAdmin.drawer.inventory.pager.total': 'total',
  // Compliance tab (WEB-014A)
  'endpointAdmin.drawer.compliance.tabLabel': 'Compliance',
  'endpointAdmin.drawer.compliance.loading': 'Loading compliance state…',
  'endpointAdmin.drawer.compliance.error': 'Failed to load compliance state.',
  'endpointAdmin.drawer.compliance.forbidden':
    'You do not have permission to view compliance state.',
  'endpointAdmin.drawer.compliance.empty':
    'This device has not been evaluated yet. Click the button below to run the first evaluation.',
  'endpointAdmin.drawer.compliance.evaluatedAt': 'Evaluated at',
  'endpointAdmin.drawer.compliance.policyDrift':
    'Policy set changed after evaluation; re-evaluation recommended.',
  'endpointAdmin.drawer.compliance.evaluate.cta': 'Evaluate now',
  'endpointAdmin.drawer.compliance.evaluate.cooldown': 'Wait… ({seconds}s)',
  'endpointAdmin.drawer.compliance.decision.compliant.label': 'Compliant',
  'endpointAdmin.drawer.compliance.decision.compliant.aria': 'Device is compliant',
  'endpointAdmin.drawer.compliance.decision.nonCompliant.label': 'Non-compliant',
  'endpointAdmin.drawer.compliance.decision.nonCompliant.aria':
    'Device is non-compliant; required software is missing or outdated',
  'endpointAdmin.drawer.compliance.decision.unauthorized.label': 'Unauthorized',
  'endpointAdmin.drawer.compliance.decision.unauthorized.aria':
    'Forbidden software detected on this device',
  'endpointAdmin.drawer.compliance.decision.unknown.label': 'Unknown',
  'endpointAdmin.drawer.compliance.decision.unknown.aria':
    'Telemetry insufficient; verdict not available',
  'endpointAdmin.drawer.compliance.staleness.heading': 'Inventory freshness',
  'endpointAdmin.drawer.compliance.staleness.soft':
    'Inventory is 24–72 hours old. Accuracy may be reduced.',
  'endpointAdmin.drawer.compliance.staleness.hard':
    'Inventory is 72+ hours old; the verdict is unreliable. Re-evaluation recommended.',
  'endpointAdmin.drawer.compliance.staleness.unavailable': 'Inventory not collected yet.',
  'endpointAdmin.drawer.compliance.staleness.stream.summary': 'Summary',
  'endpointAdmin.drawer.compliance.staleness.stream.apps': 'Apps list',
  'endpointAdmin.drawer.compliance.staleness.stream.wingetEgress': 'WinGet egress',
  'endpointAdmin.drawer.compliance.staleness.stream.fresh': 'Fresh (<24h)',
  'endpointAdmin.drawer.compliance.staleness.stream.soft': 'Stale (24–72h)',
  'endpointAdmin.drawer.compliance.staleness.stream.hard': 'Very stale (>72h)',
  'endpointAdmin.drawer.compliance.staleness.stream.unavailable': 'Not collected',
  'endpointAdmin.drawer.compliance.reasons.heading': 'Reasons',
  'endpointAdmin.drawer.compliance.reasons.blocking': 'Blocking',
  'endpointAdmin.drawer.compliance.reasons.warnings': 'Warnings',
  'endpointAdmin.drawer.compliance.reason.missing_required_app': 'Required app not installed',
  'endpointAdmin.drawer.compliance.reason.outdated_required_app':
    'Required app version insufficient',
  'endpointAdmin.drawer.compliance.reason.forbidden_app_installed': 'Forbidden app detected',
  'endpointAdmin.drawer.compliance.reason.inventory_missing': 'Inventory not collected',
  'endpointAdmin.drawer.compliance.reason.inventory_unsupported':
    'Device does not support inventory',
  'endpointAdmin.drawer.compliance.reason.apps_unavailable': 'App list not yet collected',
  'endpointAdmin.drawer.compliance.reason.inventory_stale_hard': 'Inventory is very stale',
  'endpointAdmin.drawer.compliance.reason.inventory_stale_soft': 'Inventory is stale',
  'endpointAdmin.drawer.compliance.reason.inventory_truncated': 'Inventory was truncated',
  'endpointAdmin.drawer.compliance.reason.version_compare_unsupported':
    'Version comparison not possible',
  'endpointAdmin.drawer.compliance.reason.detection_rule_unsupported':
    'Detection rule not supported',
  'endpointAdmin.drawer.compliance.reason.policy_catalog_item_unavailable':
    'Policy target missing from catalog',
  'endpointAdmin.drawer.compliance.reason.policy_empty': 'No policies defined for this tenant',
  'endpointAdmin.drawer.compliance.reason.winget_egress_missing': 'WinGet egress evidence missing',
  'endpointAdmin.drawer.compliance.reason.winget_egress_unsupported': 'WinGet egress not supported',
  'endpointAdmin.drawer.compliance.reason.winget_egress_schema_unsupported':
    'WinGet egress schema mismatch',
  'endpointAdmin.drawer.compliance.reason.winget_egress_partial':
    'WinGet egress partially successful',
  'endpointAdmin.drawer.compliance.reason.winget_source_list_warning': 'WinGet source list warning',
  'endpointAdmin.drawer.compliance.toast.evaluated': 'New evaluation completed.',
  'endpointAdmin.drawer.compliance.toast.locked':
    'Another evaluation is in flight; retry in 5 seconds.',
  'endpointAdmin.drawer.compliance.toast.forbidden':
    'Admin permission required to run this action.',
  'endpointAdmin.drawer.compliance.toast.deviceMissing': 'Device not found.',
  'endpointAdmin.drawer.compliance.toast.error': 'Evaluation failed.',
  // WEB-014B — Compliance history accordion (per-device evaluation log)
  'endpointAdmin.drawer.compliance.history.heading': 'Evaluation history',
  'endpointAdmin.drawer.compliance.history.loading': 'Loading history…',
  'endpointAdmin.drawer.compliance.history.empty': 'No history yet.',
  'endpointAdmin.drawer.compliance.history.error': 'Failed to load history. Refresh and try again.',
  'endpointAdmin.drawer.compliance.history.forbidden': 'Admin permission required to view history.',
  'endpointAdmin.drawer.compliance.history.drift': 'Policy drift',
  'endpointAdmin.drawer.compliance.history.paginationAria': 'History pagination',
  'endpointAdmin.drawer.compliance.history.prev': 'Previous',
  'endpointAdmin.drawer.compliance.history.next': 'Next',
  'endpointAdmin.drawer.compliance.history.pageIndicator':
    'Page {page} of {totalPages} · {totalElements} records',
  // WEB-014B — Cross-device compliance list page
  'endpointAdmin.compliance.list.title': 'Compliance Overview',
  'endpointAdmin.compliance.list.subtitle':
    'Latest compliance evaluation per device. Click a row to open the detail panel.',
  'endpointAdmin.compliance.list.filter.decision': 'Decision:',
  'endpointAdmin.compliance.list.filter.decisionAll': 'All',
  'endpointAdmin.compliance.list.col.hostname': 'Hostname',
  'endpointAdmin.compliance.list.col.decision': 'Decision',
  'endpointAdmin.compliance.list.col.evaluatedAt': 'Evaluated at',
  'endpointAdmin.compliance.list.col.worstStaleness': 'Staleness',
  'endpointAdmin.compliance.list.col.policyDrift': 'Policy drift',
  'endpointAdmin.compliance.list.loading': 'Loading device list…',
  'endpointAdmin.compliance.list.empty': 'No compliance records yet.',
  'endpointAdmin.compliance.list.forbidden':
    'Admin permission required to view the compliance list.',
  'endpointAdmin.compliance.list.error': 'Failed to load list. Refresh and try again.',
  'endpointAdmin.compliance.list.policyDriftBadge': 'Drift',
  'endpointAdmin.compliance.list.rowAria': 'Open details for {hostname}',
  'endpointAdmin.compliance.list.paginationAria': 'Compliance list pagination',
  'endpointAdmin.compliance.list.prev': 'Previous',
  'endpointAdmin.compliance.list.next': 'Next',
  'endpointAdmin.compliance.list.pageIndicator':
    'Page {page} of {totalPages} · {totalElements} devices',
  // Faz 22.7 D3 — Compliance Gap Mart explorer (DICT_EN parity)
  'endpointAdmin.complianceGap.title': 'Compliance Gaps',
  'endpointAdmin.complianceGap.subtitle':
    'Cross-snapshot gap map across snapshot streams — RDP enabled and pending security updates.',
  'endpointAdmin.complianceGap.filter.gapTypes': 'Gap types:',
  'endpointAdmin.complianceGap.filter.gapType.rdp_enabled': 'RDP enabled',
  'endpointAdmin.complianceGap.filter.gapType.pending_security_updates': 'Pending security updates',
  'endpointAdmin.complianceGap.filter.freshnessWindow': 'Freshness window:',
  'endpointAdmin.complianceGap.filter.freshnessWindow.7d': '7 days',
  'endpointAdmin.complianceGap.filter.freshnessWindow.30d': '30 days',
  'endpointAdmin.complianceGap.filter.freshnessWindow.90d': '90 days',
  'endpointAdmin.complianceGap.filter.freshnessWindow.366d': '1 year (max)',
  'endpointAdmin.complianceGap.col.hostname': 'Hostname',
  'endpointAdmin.complianceGap.col.gapCount': 'Gap count',
  'endpointAdmin.complianceGap.col.gaps': 'Gap types',
  'endpointAdmin.complianceGap.col.gapStrength': 'Confidence',
  'endpointAdmin.complianceGap.col.lastSeen': 'Last seen',
  'endpointAdmin.complianceGap.strength.strong': 'Strong (fresh)',
  'endpointAdmin.complianceGap.strength.weak': 'Weak (stale snapshot)',
  'endpointAdmin.complianceGap.empty':
    'No devices have gaps with these filters. "Observed devices only" — devices without snapshots in the freshness window are silently out of scope.',
  'endpointAdmin.complianceGap.loading': 'Loading gap map…',
  'endpointAdmin.complianceGap.forbidden':
    'Admin (VIEWER) permission required to view compliance gaps.',
  'endpointAdmin.complianceGap.error': 'Failed to load gap map. Refresh and try again.',
  'endpointAdmin.complianceGap.filterEcho.computedAt': 'Computed:',
  'endpointAdmin.complianceGap.filterEcho.window': 'Window:',
  'endpointAdmin.complianceGap.filterEcho.gapTypes': 'Requested gaps:',
  'endpointAdmin.complianceGap.rowAria': 'Open details for {hostname}',
  'endpointAdmin.complianceGap.paginationAria': 'Gap list pagination',
  'endpointAdmin.complianceGap.prev': 'Previous',
  'endpointAdmin.complianceGap.next': 'Next',
  'endpointAdmin.complianceGap.pageIndicator': 'Page {page} of {totalPages} · {total} devices',
  // WEB-014C — Compliance policy CRUD
  'endpointAdmin.compliance.policies.title': 'Compliance Policies',
  'endpointAdmin.compliance.policies.subtitle':
    'REQUIRED / ALLOWED / FORBIDDEN policy intent per catalog item. Missing policy defaults to ALLOWED.',
  'endpointAdmin.compliance.policies.createButton': '+ New Policy',
  'endpointAdmin.compliance.policies.editButton': 'Edit',
  'endpointAdmin.compliance.policies.deleteButton': 'Delete',
  'endpointAdmin.compliance.policies.manageDeniedTooltip':
    'Admin (MANAGE) permission required for this action.',
  'endpointAdmin.compliance.policies.loading': 'Loading policies…',
  'endpointAdmin.compliance.policies.empty': 'No policies defined yet.',
  'endpointAdmin.compliance.policies.forbidden':
    'Admin permission required to view the policy list.',
  'endpointAdmin.compliance.policies.error': 'Failed to load policies. Refresh and try again.',
  'endpointAdmin.compliance.policies.col.catalogItemKey': 'Catalog Key',
  'endpointAdmin.compliance.policies.col.displayName': 'Application',
  'endpointAdmin.compliance.policies.col.enforcement': 'Policy',
  'endpointAdmin.compliance.policies.col.enabled': 'Active',
  'endpointAdmin.compliance.policies.col.lastUpdated': 'Last Updated',
  'endpointAdmin.compliance.policies.col.actions': 'Actions',
  'endpointAdmin.compliance.policies.enforcement.required': 'REQUIRED',
  'endpointAdmin.compliance.policies.enforcement.allowed': 'ALLOWED',
  'endpointAdmin.compliance.policies.enforcement.forbidden': 'FORBIDDEN',
  'endpointAdmin.compliance.policies.enabled.yes': 'Yes',
  'endpointAdmin.compliance.policies.enabled.no': 'No',
  'endpointAdmin.compliance.policies.paginationAria': 'Policy list pagination',
  'endpointAdmin.compliance.policies.prev': 'Previous',
  'endpointAdmin.compliance.policies.next': 'Next',
  'endpointAdmin.compliance.policies.pageIndicator':
    'Page {page} of {totalPages} · {totalElements} policies',
  'endpointAdmin.compliance.policies.createDialog.title': 'New Compliance Policy',
  'endpointAdmin.compliance.policies.createDialog.catalogLabel': 'Catalog Item',
  'endpointAdmin.compliance.policies.createDialog.catalogPlaceholder': '— Select —',
  'endpointAdmin.compliance.policies.createDialog.catalogLoading': 'Loading catalog…',
  'endpointAdmin.compliance.policies.createDialog.enforcementLabel': 'Enforcement Mode',
  'endpointAdmin.compliance.policies.createDialog.enabledLabel': 'Active (include in evaluator)',
  'endpointAdmin.compliance.policies.createDialog.save': 'Save',
  'endpointAdmin.compliance.policies.createDialog.saving': 'Saving…',
  'endpointAdmin.compliance.policies.createDialog.cancel': 'Cancel',
  'endpointAdmin.compliance.policies.editDialog.title': 'Edit Policy',
  'endpointAdmin.compliance.policies.editDialog.catalogLabel': 'Catalog Item (immutable)',
  'endpointAdmin.compliance.policies.editDialog.enforcementLabel': 'Enforcement Mode',
  'endpointAdmin.compliance.policies.editDialog.enabledLabel': 'Active (include in evaluator)',
  'endpointAdmin.compliance.policies.editDialog.save': 'Update',
  'endpointAdmin.compliance.policies.editDialog.saving': 'Updating…',
  'endpointAdmin.compliance.policies.editDialog.cancel': 'Cancel',
  'endpointAdmin.compliance.policies.deleteDialog.title': 'Delete Policy',
  'endpointAdmin.compliance.policies.deleteDialog.body':
    'Are you sure you want to delete the policy for {catalog}? Policy record cannot be restored.',
  'endpointAdmin.compliance.policies.deleteDialog.softDisableHint':
    'To temporarily disable, use Edit and uncheck the Active box instead.',
  'endpointAdmin.compliance.policies.deleteDialog.confirm': 'Delete',
  'endpointAdmin.compliance.policies.deleteDialog.deleting': 'Deleting…',
  'endpointAdmin.compliance.policies.deleteDialog.cancel': 'Cancel',
  'endpointAdmin.compliance.policies.toast.catalogRequired': 'Select a catalog item.',
  'endpointAdmin.compliance.policies.toast.duplicate':
    'A policy already exists for this catalog item.',
  'endpointAdmin.compliance.policies.toast.forbidden': 'Admin permission required for this action.',
  'endpointAdmin.compliance.policies.toast.invalid': 'Form validation failed.',
  'endpointAdmin.compliance.policies.toast.conflict':
    'Policy was modified by another session. Refresh and retry.',
  'endpointAdmin.compliance.policies.toast.notFound': 'Policy not found. List will refresh.',
  'endpointAdmin.compliance.policies.toast.createFailed': 'Failed to create policy.',
  'endpointAdmin.compliance.policies.toast.updateFailed': 'Failed to update policy.',
  'endpointAdmin.compliance.policies.toast.deleteFailed': 'Failed to delete policy.',
  // WEB-014D — Software Catalog tab (EN)
  'endpointAdmin.drawer.softwareCatalog.heading': 'Installable Software',
  'endpointAdmin.drawer.softwareCatalog.subtitle':
    'Approved catalog items. Preflight runs before each install; blocking reasons are shown.',
  'endpointAdmin.drawer.softwareCatalog.loading': 'Loading catalog…',
  'endpointAdmin.drawer.softwareCatalog.error': 'Failed to load catalog. Refresh and try again.',
  'endpointAdmin.drawer.softwareCatalog.forbidden':
    'You do not have permission to install software on this device.',
  'endpointAdmin.drawer.softwareCatalog.empty': 'No approved + enabled catalog items available.',
  'endpointAdmin.drawer.softwareCatalog.col.displayName': 'Application',
  'endpointAdmin.drawer.softwareCatalog.col.publisher': 'Publisher',
  'endpointAdmin.drawer.softwareCatalog.col.packageId': 'Package ID',
  'endpointAdmin.drawer.softwareCatalog.col.riskTier': 'Risk',
  'endpointAdmin.drawer.softwareCatalog.col.actions': 'Action',
  'endpointAdmin.drawer.softwareCatalog.kur': 'Install',
  'endpointAdmin.drawer.softwareCatalog.kur.offlineHint':
    'Device is offline; the install will queue but is not recommended.',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.heading': 'Recent Installs',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.empty':
    'No installs recorded for this device yet.',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.loading': 'Loading recent installs…',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.app': 'Application',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.decision': 'Preflight',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.result': 'Result',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.reportedAt': 'Time',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.col.verification': 'Verification',
  'endpointAdmin.drawer.softwareCatalog.recentInstalls.detectedVersion':
    'Detected version: {version}',
  'endpointAdmin.drawer.softwareCatalog.riskTier.LOW': 'Low',
  'endpointAdmin.drawer.softwareCatalog.riskTier.MEDIUM': 'Medium',
  'endpointAdmin.drawer.softwareCatalog.riskTier.HIGH': 'High',
  'endpointAdmin.drawer.install.modal.title': '{name} install',
  'endpointAdmin.drawer.install.modal.loading': 'Running preflight…',
  'endpointAdmin.drawer.install.modal.error': 'Preflight failed. Close and reopen this dialog.',
  'endpointAdmin.drawer.install.modal.forbidden':
    'Admin (MANAGE) permission required for this action.',
  'endpointAdmin.drawer.install.modal.notFound':
    'Catalog item not found or device is out of scope.',
  'endpointAdmin.drawer.install.decision.PASS.label': 'PASS',
  'endpointAdmin.drawer.install.decision.PASS.aria': 'Preflight passed; install may proceed',
  'endpointAdmin.drawer.install.decision.WARN.label': 'WARN',
  'endpointAdmin.drawer.install.decision.WARN.aria':
    'Preflight passed with warnings; proceed carefully',
  'endpointAdmin.drawer.install.decision.BLOCK.label': 'BLOCK',
  'endpointAdmin.drawer.install.decision.BLOCK.aria': 'Preflight blocked; install cannot proceed',
  'endpointAdmin.drawer.install.installedState.INSTALLED': 'Already installed on this device',
  'endpointAdmin.drawer.install.installedState.NOT_INSTALLED': 'Not installed on this device',
  'endpointAdmin.drawer.install.installedState.UNKNOWN':
    'Installed status could not be verified from inventory',
  'endpointAdmin.drawer.install.reasons.heading': 'Reasons',
  'endpointAdmin.drawer.install.blockingReasons.heading': 'Blocking reasons',
  'endpointAdmin.drawer.install.warnings.heading': 'Warnings',
  'endpointAdmin.drawer.install.requirements.heading': 'Requirements',
  'endpointAdmin.drawer.install.evidence.heading': 'Decision evidence',
  'endpointAdmin.drawer.install.evidence.inventoryUpdated': 'Inventory updated: {timestamp}',
  'endpointAdmin.drawer.install.evidence.summaryCollected': 'Summary collected: {timestamp}',
  'endpointAdmin.drawer.install.evidence.appsCollected': 'Apps list collected: {timestamp}',
  'endpointAdmin.drawer.install.evidence.wingetEgress':
    'WinGet egress: {timestamp} (schema v{schemaVersion})',
  'endpointAdmin.drawer.install.evidence.catalogRev': 'Catalog rev: {rowVersion} ({timestamp})',
  'endpointAdmin.drawer.install.reason.label': 'Install reason (optional)',
  'endpointAdmin.drawer.install.reason.placeholder':
    'Describe why this install is needed (added to the audit trail).',
  'endpointAdmin.drawer.install.confirm': 'Confirm Install',
  'endpointAdmin.drawer.install.cancel': 'Cancel',
  'endpointAdmin.drawer.install.toast.success': 'Install command queued (ID: {commandId})',
  'endpointAdmin.drawer.install.toast.blockRecompute':
    'Preflight changed: catalog or inventory updated since open, install is now blocked.',
  'endpointAdmin.drawer.install.toast.validation': 'Request validation failed. Check the fields.',
  'endpointAdmin.drawer.install.toast.notFound': 'Catalog item not found; list will refresh.',
  'endpointAdmin.drawer.install.toast.forbidden':
    'Admin (MANAGE) permission required for this action.',
  'endpointAdmin.drawer.install.toast.error': 'Failed to start install.',
  'endpointAdmin.drawer.install.reasonCode.already_installed_different_version':
    'A different version is already installed.',
  'endpointAdmin.drawer.install.reasonCode.apps_unavailable':
    'Application list has not been collected yet.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_disabled': 'Catalog item is disabled.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_draft':
    'Catalog item is still a draft and cannot be installed.',
  'endpointAdmin.drawer.install.reasonCode.catalog_item_revoked': 'Catalog item has been revoked.',
  'endpointAdmin.drawer.install.reasonCode.device_decommissioned':
    'Device has been decommissioned.',
  'endpointAdmin.drawer.install.reasonCode.device_not_online':
    'Device is offline; install waits for online state.',
  'endpointAdmin.drawer.install.reasonCode.installed_state_unknown':
    'Installed state could not be determined from inventory.',
  'endpointAdmin.drawer.install.reasonCode.installer_type_not_install_ready':
    'This installer type does not yet support installs.',
  'endpointAdmin.drawer.install.reasonCode.inventory_missing':
    'Inventory has not been collected yet; collect inventory first.',
  'endpointAdmin.drawer.install.reasonCode.inventory_stale':
    'Inventory is stale; refresh is recommended.',
  'endpointAdmin.drawer.install.reasonCode.inventory_unsupported':
    'Device does not support inventory collection.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_missing':
    'WinGet egress evidence missing.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_partial':
    'WinGet egress partially succeeded.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_schema_unsupported':
    'WinGet egress schema is unsupported.',
  'endpointAdmin.drawer.install.reasonCode.winget_egress_unsupported':
    'WinGet egress is not supported on this device.',
  'endpointAdmin.drawer.install.reasonCode.winget_fixed_probe_package_mismatch':
    'WinGet fixed probe package mismatch.',
  'endpointAdmin.drawer.install.reasonCode.winget_not_ready': 'WinGet is not ready on this device.',
  'endpointAdmin.drawer.install.reasonCode.winget_package_query_inconclusive':
    'WinGet package query was inconclusive.',
  'endpointAdmin.drawer.install.reasonCode.winget_package_query_not_found':
    'WinGet package not found in the source.',
  'endpointAdmin.drawer.install.reasonCode.winget_source_list_warning':
    'WinGet source list warning.',
  'endpointAdmin.modal.title.LOCK_USER_LOGIN': 'Lock User Login',
  'endpointAdmin.modal.title.UNLOCK_USER_LOGIN': 'Unlock User Login',
  'endpointAdmin.modal.title.CHANGE_LOCAL_PASSWORD': 'Change Local Password',
  'endpointAdmin.modal.title.ROTATE_CREDENTIAL': 'Rotate Credential',
  'endpointAdmin.modal.title.UPDATE_AGENT': 'Update Agent',
  'endpointAdmin.modal.agentUpdate.note':
    'Pick an approved release. The trust decision is made at release approval; the update package is resolved server-side (no URL/hash/signer is sent from the UI).',
  'endpointAdmin.modal.agentUpdate.releaseLabel': 'Approved release',
  'endpointAdmin.modal.agentUpdate.loading': 'Loading releases…',
  'endpointAdmin.modal.agentUpdate.releasesError': 'Could not load releases.',
  'endpointAdmin.modal.agentUpdate.noReleases':
    'No dispatchable (approved + enabled) agent release.',
  'endpointAdmin.modal.agentUpdate.tier.TRUSTED_SIGNED': 'Trusted signed',
  'endpointAdmin.modal.agentUpdate.tier.LAB_ONLY_EVIDENCE': 'Lab only',
  'endpointAdmin.modal.agentUpdate.dispatchError': 'Could not dispatch the agent update command.',
  'endpointAdmin.modal.agentUpdate.capabilityMissing':
    'The latest heartbeat for this device does not include managed agent updates. The command was blocked for safety. Repair and re-enroll the device once; managed updates become available after a fresh heartbeat.',
  'endpointAdmin.modal.agentUpdate.openRecovery': 'Open device recovery',
  'endpointAdmin.modal.agentUpdate.dispatch': 'Update',
  'endpointAdmin.modal.agentUpdate.dispatchDisabledHint':
    'Pick a release and enter a reason to dispatch.',
  'endpointAdmin.modal.tpmRenewal.title': 'Renew TPM Certificate',
  'endpointAdmin.modal.tpmRenewal.note':
    'The installed agent performs renewal as LocalSystem. No enrollment token or PowerShell command is exposed to the browser.',
  'endpointAdmin.modal.tpmRenewal.reasonLabel': 'Reason',
  'endpointAdmin.modal.tpmRenewal.dispatchError':
    'Could not dispatch the TPM/certificate renewal command.',
  'endpointAdmin.modal.tpmRenewal.capabilityMissing':
    'This agent version does not support browser-managed TPM/certificate renewal. Install the latest approved agent release, wait for a new heartbeat, and try again.',
  'endpointAdmin.modal.tpmRenewal.cancel': 'Cancel',
  'endpointAdmin.modal.tpmRenewal.dispatch': 'Start Renewal',
  'endpointAdmin.modal.tpmRenewal.dispatching': 'Dispatching…',
  // platform-web#980 — see the Turkish block; codes come from
  // platform-agent internal/winget.
  'endpointAdmin.drawer.install.failureReason.egress_not_ready':
    'Device could not reach the package source (network/proxy)',
  'endpointAdmin.drawer.install.failureReason.winget_not_installed':
    'WinGet is not installed on the device',
  'endpointAdmin.drawer.install.failureReason.locator_unavailable': 'WinGet could not be located',
  'endpointAdmin.drawer.install.failureReason.install_timeout': 'The install timed out',
  'endpointAdmin.drawer.install.failureReason.preexisting_version_conflict':
    'A conflicting version is already installed',
  'endpointAdmin.drawer.install.failureReason.provider_unsupported':
    'The package provider is not supported',
  'endpointAdmin.drawer.install.failureReason.package_id_missing':
    'The catalog entry has no package id',
  'endpointAdmin.drawer.install.failureReason.detection_rule_invalid':
    'The catalog detection rule is invalid',
  'endpointAdmin.drawer.install.failureReason.detection_rule_package_id_mismatch':
    'The detection rule does not match the package id',
  'endpointAdmin.drawer.install.failureReason.args_policy_preset_unknown':
    'The install argument preset is unknown',
  'endpointAdmin.drawer.install.failureReason.args_preset_render_failed':
    'The install arguments could not be rendered',
  'endpointAdmin.drawer.install.failureReason.detection_probe_unwired':
    'This agent build has no detection probe',
  'endpointAdmin.drawer.install.failureReason.install_runner_unwired':
    'This agent build has no install runner',
  'endpointAdmin.drawer.install.failureReason.post_verify_inconclusive_version_required':
    'The installed version could not be verified',
  'endpointAdmin.drawer.install.failureReason.post_verify_version_predicate_failed':
    'The installed version did not meet the expected condition',
  'endpointAdmin.drawer.install.failureReason.wingetExit': 'WinGet exit code {code}',
  // finalStatus fallbacks — used when the agent reports no finer-grained code.
  'endpointAdmin.drawer.install.failureReason.FAILED_EGRESS':
    'Device could not reach the package source',
  'endpointAdmin.drawer.install.failureReason.FAILED_INSTALL': 'The install failed',
  'endpointAdmin.drawer.install.failureReason.FAILED_TIMEOUT': 'Timed out',
  'endpointAdmin.drawer.install.failureReason.FAILED_VERIFICATION':
    'The install could not be verified',
  'endpointAdmin.drawer.install.failureReason.FAILED_INTERNAL': 'Agent internal error',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_PLATFORM':
    'The operating system is not supported',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_DETECTION_RULE':
    'The detection rule is not supported',
  'endpointAdmin.drawer.install.failureReason.FAILED_UNSUPPORTED_ARGS_POLICY':
    'The argument policy is not supported',
  'endpointAdmin.drawer.install.failureReason.FAILED_PREEXISTING_VERSION_CONFLICT':
    'A conflicting version is already installed',
  // GAP 1 slice 2 — AG-029 release catalog management.
  'endpointAdmin.releases.page.title': 'Agent Update Releases',
  'endpointAdmin.releases.page.newButton': 'New Release',
  'endpointAdmin.releases.page.statusFilter': 'Status:',
  'endpointAdmin.releases.page.error': 'Could not load releases.',
  'endpointAdmin.releases.page.empty': 'No releases.',
  'endpointAdmin.releases.col.releaseId': 'Release ID',
  'endpointAdmin.releases.col.channel': 'Channel',
  'endpointAdmin.releases.col.targetVersion': 'Target Version',
  'endpointAdmin.releases.col.signingTier': 'Signing Tier',
  'endpointAdmin.releases.col.status': 'Status',
  'endpointAdmin.releases.col.enabled': 'Enabled',
  'endpointAdmin.releases.col.lastUpdatedAt': 'Last Updated',
  'endpointAdmin.releases.col.actions': 'Actions',
  'endpointAdmin.releases.tier.TRUSTED_SIGNED': 'Trusted signed',
  'endpointAdmin.releases.tier.LAB_ONLY_EVIDENCE': 'Lab only',
  'endpointAdmin.releases.action.approve': 'Approve',
  'endpointAdmin.releases.action.revoke': 'Revoke',
  'endpointAdmin.releases.approve.makerCheckerError':
    'The release creator cannot approve their own release (dual control).',
  'endpointAdmin.releases.approve.error': 'Could not approve the release.',
  'endpointAdmin.releases.revoke.title': 'Revoke Release',
  'endpointAdmin.releases.revoke.reasonLabel': 'Revocation reason (required)',
  'endpointAdmin.releases.revoke.error': 'Could not revoke the release.',
  'endpointAdmin.releases.create.title': 'New Agent Update Release',
  'endpointAdmin.releases.create.labWarning':
    'This release is not production-trusted; use only for lab/test evidence.',
  'endpointAdmin.releases.create.error': 'Could not create the release (server validation).',
  'endpointAdmin.releases.create.validation': 'Please fix the highlighted fields.',
  'endpointAdmin.releases.create.submit': 'Create',
  'endpointAdmin.releases.field.releaseId': 'Release ID',
  'endpointAdmin.releases.field.channel': 'Channel',
  'endpointAdmin.releases.field.targetVersion': 'Target Version',
  'endpointAdmin.releases.field.binaryUrl': 'Binary URL (https)',
  'endpointAdmin.releases.field.manifestUrl': 'Manifest URL',
  'endpointAdmin.releases.field.sha256': 'SHA-256 (64 hex)',
  'endpointAdmin.releases.field.sha512': 'SHA-512 (128 hex, optional)',
  'endpointAdmin.releases.field.signerThumbprint': 'Signer thumbprint',
  'endpointAdmin.releases.field.signingTier': 'Signing Tier',
  'endpointAdmin.releases.field.maxBytes': 'Maximum binary size (bytes)',
  'endpointAdmin.releases.field.releaseNotes': 'Release notes',
  // GAP 1 slice 3 — BE-029 approved software bundles.
  'endpointAdmin.bundles.page.title': 'Software Bundles',
  'endpointAdmin.bundles.page.newButton': 'New Bundle',
  'endpointAdmin.bundles.page.statusFilter': 'Status:',
  'endpointAdmin.bundles.page.error': 'Could not load bundles.',
  'endpointAdmin.bundles.page.empty': 'No bundles.',
  'endpointAdmin.bundles.col.bundleId': 'Bundle ID',
  'endpointAdmin.bundles.col.displayName': 'Display Name',
  'endpointAdmin.bundles.col.status': 'Status',
  'endpointAdmin.bundles.col.enabled': 'Enabled',
  'endpointAdmin.bundles.col.lastUpdatedAt': 'Last Updated',
  'endpointAdmin.bundles.col.actions': 'Actions',
  'endpointAdmin.bundles.action.approve': 'Approve',
  'endpointAdmin.bundles.action.revoke': 'Revoke',
  'endpointAdmin.bundles.approve.makerCheckerError':
    'The bundle creator cannot approve their own bundle (dual control).',
  'endpointAdmin.bundles.approve.error': 'Could not approve the bundle.',
  'endpointAdmin.bundles.revoke.title': 'Revoke Bundle',
  'endpointAdmin.bundles.revoke.reasonLabel': 'Revocation reason (required)',
  'endpointAdmin.bundles.revoke.error': 'Could not revoke the bundle.',
  'endpointAdmin.bundles.create.title': 'New Software Bundle',
  'endpointAdmin.bundles.create.error': 'Could not create the bundle (server validation).',
  'endpointAdmin.bundles.create.validation': 'Please fix the highlighted fields.',
  'endpointAdmin.bundles.create.submit': 'Create',
  'endpointAdmin.bundles.field.bundleId': 'Bundle ID',
  'endpointAdmin.bundles.field.displayName': 'Display Name',
  'endpointAdmin.bundles.field.description': 'Description',
  'endpointAdmin.bundles.field.catalogItemIds': 'Catalog item IDs',
  'endpointAdmin.bundles.field.catalogItemIdsHint': 'separate by comma/space/newline (max 32)',
  // GAP 1 slice 4 — BE-026 device rollout-ring assignment.
  'endpointAdmin.rollout.section.heading': 'Deployment Ring',
  'endpointAdmin.rollout.section.current': 'Current',
  'endpointAdmin.rollout.section.button': 'Set',
  'endpointAdmin.rollout.section.saved': 'Deployment ring updated.',
  'endpointAdmin.rollout.ring.unassigned': 'Unassigned',
  'endpointAdmin.rollout.modal.title': 'Set Deployment Ring',
  'endpointAdmin.rollout.modal.submit': 'Save',
  'endpointAdmin.rollout.modal.validation': 'Invalid tags (slug, max 32 items, ≤64 chars).',
  'endpointAdmin.rollout.modal.error': 'Could not update the deployment ring.',
  'endpointAdmin.rollout.field.ring': 'Ring',
  'endpointAdmin.rollout.field.tags': 'Tags',
  'endpointAdmin.rollout.field.tagsHint': 'separate by comma/space (max 32)',
  // GAP 1 slice 5 — BE-027 device maintenance tokens.
  'endpointAdmin.maint.title': 'Maintenance Tokens',
  'endpointAdmin.maint.section.heading': 'Maintenance Tokens',
  'endpointAdmin.maint.section.button': 'Manage',
  'endpointAdmin.maint.create.heading': 'New Maintenance Token',
  'endpointAdmin.maint.create.submit': 'Create Token',
  'endpointAdmin.maint.create.validation': 'Please check the reason and expiry.',
  'endpointAdmin.maint.create.error': 'Could not create the token.',
  'endpointAdmin.maint.field.action': 'Action',
  'endpointAdmin.maint.field.expiry': 'Expires in',
  'endpointAdmin.maint.field.reason': 'Reason (required)',
  'endpointAdmin.maint.expiry.15': '15 minutes',
  'endpointAdmin.maint.expiry.60': '1 hour',
  'endpointAdmin.maint.expiry.480': '8 hours',
  'endpointAdmin.maint.expiry.1440': '1 day',
  'endpointAdmin.maint.expiry.10080': '7 days',
  'endpointAdmin.maint.uninstallWarning':
    'UNINSTALL_AGENT: this token authorizes the agent to uninstall itself.',
  'endpointAdmin.maint.reveal.warning':
    'This token is shown only now. If you close this you cannot retrieve it again — copy and store it securely now.',
  'endpointAdmin.maint.reveal.copy': 'Copy',
  'endpointAdmin.maint.reveal.copied': 'Copied',
  'endpointAdmin.maint.reveal.expiresAt': 'Expires at',
  'endpointAdmin.maint.reveal.ack': 'Done, I saved it',
  'endpointAdmin.maint.list.heading': 'Existing Tokens',
  'endpointAdmin.maint.list.empty': 'No tokens.',
  'endpointAdmin.maint.col.action': 'Action',
  'endpointAdmin.maint.col.status': 'Status',
  'endpointAdmin.maint.col.reason': 'Reason',
  'endpointAdmin.maint.col.expiresAt': 'Expires',
  'endpointAdmin.maint.action.revoke': 'Revoke',
  'endpointAdmin.maint.revoke.confirm': 'Confirm',
  'endpointAdmin.maint.revoke.error': 'Could not revoke the token.',
  'endpointAdmin.modal.field.username': 'Target username',
  'endpointAdmin.modal.field.usernamePlaceholder': 'e.g. acme\\admin or admin',
  'endpointAdmin.modal.field.reason': 'Reason (required, max 512 chars)',
  'endpointAdmin.modal.field.reasonPlaceholder':
    'Explain why this command is needed (added to the audit trail).',
  'endpointAdmin.modal.submit': 'Send Command',
  'endpointAdmin.modal.cancel': 'Cancel',
  'endpointAdmin.modal.requiredField': 'This field is required.',
  'endpointAdmin.modal.reasonTooLong': 'Exceeds 512-character limit.',
  // Device lifecycle (V56) — DECOMMISSION / REACTIVATE.
  'endpointAdmin.lifecycle.section.heading': 'Lifecycle',
  'endpointAdmin.lifecycle.section.note':
    'Decommissioning is reversible: data is retained and the agent receives no new work. Reactivation reverses it.',
  'endpointAdmin.lifecycle.section.done.decommission': 'Device decommissioned.',
  'endpointAdmin.lifecycle.section.done.reactivate': 'Device reactivated.',
  'endpointAdmin.lifecycle.button.decommission': 'Decommission',
  'endpointAdmin.lifecycle.button.reactivate': 'Reactivate',
  'endpointAdmin.lifecycle.modal.title.decommission': 'Decommission device',
  'endpointAdmin.lifecycle.modal.title.reactivate': 'Reactivate device',
  'endpointAdmin.lifecycle.modal.warning.decommission':
    'The device will be decommissioned: pending commands, maintenance tokens and open uninstall requests are cancelled. Reversible — no data is deleted.',
  'endpointAdmin.lifecycle.modal.warning.reactivate':
    'The device will be reactivated. Online status is earned again on the next heartbeat.',
  'endpointAdmin.lifecycle.modal.submit.decommission': 'Decommission',
  'endpointAdmin.lifecycle.modal.submit.reactivate': 'Reactivate',
  'endpointAdmin.lifecycle.modal.error': 'The operation failed. Please try again.',
  'endpointAdmin.command.status.QUEUED': 'Queued',
  'endpointAdmin.command.status.DELIVERED': 'Delivered',
  'endpointAdmin.command.status.ACKED': 'Acked',
  'endpointAdmin.command.status.RUNNING': 'Running',
  'endpointAdmin.command.status.SUCCEEDED': 'Succeeded',
  'endpointAdmin.command.status.FAILED': 'Failed',
  'endpointAdmin.command.status.EXPIRED': 'Expired',
  'endpointAdmin.command.status.CANCELLED': 'Cancelled',
  'endpointAdmin.drawer.install.resultStatus.SUCCEEDED': 'Succeeded',
  'endpointAdmin.drawer.install.resultStatus.FAILED': 'Failed',
  'endpointAdmin.drawer.install.resultStatus.PARTIAL': 'Partial',
  'endpointAdmin.drawer.install.resultStatus.UNSUPPORTED': 'Unsupported',
  'endpointAdmin.drawer.install.resultStatus.pending': '—',
  'endpointAdmin.drawer.install.postVerification.SATISFIED': 'Satisfied',
  'endpointAdmin.drawer.install.postVerification.UNSATISFIED': 'Unsatisfied',
  'endpointAdmin.drawer.install.postVerification.UNKNOWN': 'Inconclusive',
  'endpointAdmin.drawer.install.postVerification.pending': '—',
  'endpointAdmin.drawer.install.postVerification.SATISFIED.aria':
    'Install confirmed by authoritative (registry) verification',
  'endpointAdmin.drawer.install.postVerification.UNSATISFIED.aria':
    'Expected package was not detected after install',
  'endpointAdmin.drawer.install.postVerification.UNKNOWN.aria':
    'Verification inconclusive (WinGet confirm-only, Session-0)',
  'endpointAdmin.command.approval.NOT_REQUIRED': 'No approval needed',
  'endpointAdmin.command.approval.PENDING': 'Awaiting approval',
  'endpointAdmin.command.approval.APPROVED': 'Approved',
  'endpointAdmin.command.approval.REJECTED': 'Rejected',
  'endpointAdmin.command.lastError.label': 'Failure reason',
  // Path C3 — Endpoint catalog authoring UI (DICT_EN parity).
  'endpointAdmin.catalog.page.title': 'Software Catalog',
  'endpointAdmin.catalog.page.newButton': 'New Catalog Item',
  'endpointAdmin.catalog.page.statusFilter': 'Status',
  'endpointAdmin.catalog.page.empty': 'No catalog items found.',
  'endpointAdmin.catalog.page.error': 'Failed to load catalog.',
  'endpointAdmin.catalog.col.catalogItemId': 'ID',
  'endpointAdmin.catalog.col.displayName': 'Name',
  'endpointAdmin.catalog.col.provider': 'Provider',
  'endpointAdmin.catalog.col.packageId': 'Package ID',
  'endpointAdmin.catalog.col.status': 'Status',
  'endpointAdmin.catalog.col.riskTier': 'Risk',
  'endpointAdmin.catalog.col.enabled': 'Enabled',
  'endpointAdmin.catalog.col.lastUpdatedAt': 'Last updated',
  'endpointAdmin.catalog.drawer.title.new': 'New Catalog Item',
  'endpointAdmin.catalog.drawer.title.edit': 'Edit Catalog Item',
  'endpointAdmin.catalog.drawer.close': 'Close',
  'endpointAdmin.catalog.drawer.cancel': 'Cancel',
  'endpointAdmin.catalog.drawer.save.new': 'Create',
  'endpointAdmin.catalog.drawer.save.edit': 'Save',
  'endpointAdmin.catalog.drawer.loading': 'Loading catalog item…',
  'endpointAdmin.catalog.drawer.unknownRule':
    'This item carries an unknown detection rule shape; editing is disabled (fail-closed).',
  'endpointAdmin.catalog.field.catalogItemId': 'Catalog ID',
  'endpointAdmin.catalog.field.provider': 'Provider',
  'endpointAdmin.catalog.field.packageId': 'Package ID',
  'endpointAdmin.catalog.field.displayName': 'Display name',
  'endpointAdmin.catalog.field.publisher': 'Publisher',
  'endpointAdmin.catalog.field.riskTier': 'Risk tier',
  'endpointAdmin.catalog.detection.heading': 'Detection rule',
  'endpointAdmin.catalog.detection.serverAuthoritative':
    'This form is a preview check; the server validation is authoritative.',
  'endpointAdmin.catalog.detection.type.WINGET_PACKAGE': 'WinGet package',
  'endpointAdmin.catalog.detection.type.REGISTRY_UNINSTALL': 'Registry (Uninstall key)',
  'endpointAdmin.catalog.detection.type.FILE_EXISTS': 'File exists',
  'endpointAdmin.catalog.detection.type.FILE_SHA256': 'File SHA-256',
  'endpointAdmin.catalog.detection.type.FILE_VERSION': 'File version',
  'endpointAdmin.catalog.detection.winget.packageId': 'WinGet package ID',
  'endpointAdmin.catalog.detection.winget.source': 'Source (optional)',
  'endpointAdmin.catalog.detection.registry.displayNamePattern': 'Display name pattern',
  'endpointAdmin.catalog.detection.registry.minVersion': 'Minimum version (optional)',
  'endpointAdmin.catalog.detection.file.absolutePath': 'Absolute path (C:\\Program Files\\…)',
  'endpointAdmin.catalog.detection.sha256.expectedSha256': 'Expected SHA-256 (64 hex)',
  'endpointAdmin.catalog.detection.sha256.maxHashBytes': 'Max bytes (≤ 512 MiB, optional)',
  'endpointAdmin.catalog.detection.version.fileVersionField': 'Version source',
  'endpointAdmin.catalog.detection.version.field.FILE_VERSION': 'FileVersion',
  'endpointAdmin.catalog.detection.version.field.PRODUCT_VERSION': 'ProductVersion',
  'endpointAdmin.catalog.detection.version.predicateKind': 'Predicate',
  'endpointAdmin.catalog.detection.version.kind.EXACT': 'Exact',
  'endpointAdmin.catalog.detection.version.kind.MIN': 'Minimum',
  'endpointAdmin.catalog.detection.version.kind.RANGE': 'Range',
  'endpointAdmin.catalog.detection.version.value': 'Version',
  'endpointAdmin.catalog.detection.version.min': 'Min version',
  'endpointAdmin.catalog.detection.version.max': 'Max version',
  'endpointAdmin.catalog.detection.version.minInclusive': 'Min inclusive',
  'endpointAdmin.catalog.detection.version.maxInclusive': 'Max inclusive',
  'endpointAdmin.catalog.validation.path.ok': 'Path looks valid (preview check).',
  'endpointAdmin.catalog.validation.path.pathRequired': 'Absolute path is required.',
  'endpointAdmin.catalog.validation.path.unc': 'UNC paths (\\\\server\\share) are forbidden.',
  'endpointAdmin.catalog.validation.path.forwardSlash':
    'Use backslash (\\), not forward slash (/).',
  'endpointAdmin.catalog.validation.path.envVar':
    'Environment variable (%VAR%) expansion is forbidden.',
  'endpointAdmin.catalog.validation.path.parentTraversal': 'Parent (..) segments are forbidden.',
  'endpointAdmin.catalog.validation.path.dotSegment': 'Current (.) segments are forbidden.',
  'endpointAdmin.catalog.validation.path.shortName83':
    '8.3 short-name form (PROGRA~1) is forbidden.',
  'endpointAdmin.catalog.validation.path.ads': 'Alternate Data Stream (path:stream) is forbidden.',
  'endpointAdmin.catalog.validation.path.controlChar': 'Control characters are forbidden.',
  'endpointAdmin.catalog.validation.path.notAbsolute': 'Path must be absolute (e.g. C:\\…).',
  'endpointAdmin.catalog.validation.path.allowlist':
    'Path must reside under an allowlisted prefix (Program Files / ProgramData / Windows).',
  'endpointAdmin.catalog.validation.sha256.invalid': 'SHA-256 must be 64 lowercase hex chars.',
  'endpointAdmin.catalog.validation.sha256.maxHashBytesInvalid':
    'Max bytes must be a non-negative integer ≤ 512 MiB.',
  'endpointAdmin.catalog.permission.required':
    'You need endpoint:catalog:write to author this catalog.',
  'endpointAdmin.catalog.error.fetch': 'Failed to fetch catalog item.',
  'endpointAdmin.catalog.error.forbidden':
    'ENDPOINT_CATALOG_AUTHOR / catalog write permission required.',
  'endpointAdmin.catalog.error.validation': 'Server validation failed.',
  'endpointAdmin.catalog.error.badRequest': 'Invalid request — check the fields.',
  'endpointAdmin.catalog.error.generic': 'An error occurred while saving.',

  // platform-web #922 — catalog uninstall-support setting (maker-checker).
  'endpointAdmin.catalog.uninstallSupport.heading': 'Uninstall support',
  'endpointAdmin.catalog.uninstallSupport.help':
    'This setting is not saved with the form above. One administrator proposes the change and a different one approves it.',
  'endpointAdmin.catalog.uninstallSupport.value.on':
    'On: uninstall requests can be created for this software.',
  'endpointAdmin.catalog.uninstallSupport.value.off':
    'Off: uninstall requests cannot be created for this software.',
  'endpointAdmin.catalog.uninstallSupport.value.unknown':
    'The server did not return the current value.',
  'endpointAdmin.catalog.uninstallSupport.loading': 'Loading pending change requests…',
  'endpointAdmin.catalog.uninstallSupport.loadError':
    'Could not load pending change requests; this setting cannot be changed right now.',
  'endpointAdmin.catalog.uninstallSupport.notApproved':
    'This setting can only be changed on APPROVED catalog items.',
  'endpointAdmin.catalog.uninstallSupport.reasonLabel': 'Reason',
  'endpointAdmin.catalog.uninstallSupport.propose.on': 'Propose turning uninstall support on',
  'endpointAdmin.catalog.uninstallSupport.propose.off': 'Propose turning uninstall support off',
  'endpointAdmin.catalog.uninstallSupport.pending.on':
    'Waiting for approval: uninstall support will be turned on.',
  'endpointAdmin.catalog.uninstallSupport.pending.off':
    'Waiting for approval: uninstall support will be turned off.',
  'endpointAdmin.catalog.uninstallSupport.pending.proposedBy': 'Proposed by:',
  'endpointAdmin.catalog.uninstallSupport.ownRequest':
    'You proposed this change; a different administrator must approve it.',
  'endpointAdmin.catalog.uninstallSupport.approve': 'Approve',
  'endpointAdmin.catalog.uninstallSupport.reject': 'Reject',
  'endpointAdmin.catalog.uninstallSupport.rejectNeedsReason': 'Enter a reason to reject.',
  'endpointAdmin.catalog.uninstallSupport.done.proposed':
    'Proposal recorded; waiting for a different administrator to approve it.',
  'endpointAdmin.catalog.uninstallSupport.done.approved': 'Approved; the setting has been applied.',
  'endpointAdmin.catalog.uninstallSupport.done.rejected':
    'Proposal rejected; the setting was not changed.',
  'endpointAdmin.catalog.uninstallSupport.error.forbidden':
    'Not allowed: you cannot approve your own proposal, or you lack manage permission.',
  'endpointAdmin.catalog.uninstallSupport.error.conflict':
    'The item or the proposal is not in a state that allows this action.',
  'endpointAdmin.catalog.uninstallSupport.error.generic':
    'The uninstall-support action could not be completed.',

  // AG-028 Phase 3 — Managed Uninstall (DICT_EN parity).
  'endpointAdmin.drawer.softwareCatalog.kaldir': 'Uninstall',
  'endpointAdmin.drawer.softwareCatalog.kaldir.offlineHint':
    'Device is offline; the uninstall request can be sent but runs once the agent reconnects.',
  'endpointAdmin.drawer.uninstall.modal.title': 'Uninstall {name}',
  'endpointAdmin.drawer.uninstall.modal.warning':
    'This creates a request to uninstall the software from the device. It runs only after a DIFFERENT admin approves it (maker-checker). Uninstall is only possible for software the platform installed.',
  'endpointAdmin.drawer.uninstall.reason.label': 'Uninstall reason (required)',
  'endpointAdmin.drawer.uninstall.reason.placeholder':
    'e.g. removing due to license cancellation / security policy',
  'endpointAdmin.drawer.uninstall.reason.required': 'An uninstall reason is required.',
  'endpointAdmin.drawer.uninstall.cancel': 'Cancel',
  'endpointAdmin.drawer.uninstall.confirm': 'Send uninstall request',
  'endpointAdmin.drawer.uninstall.toast.success': 'Uninstall request sent, awaiting approval.',
  'endpointAdmin.drawer.uninstall.error.badRequest': 'Invalid request',
  'endpointAdmin.drawer.uninstall.error.forbidden':
    'You are not authorized to create this uninstall request.',
  'endpointAdmin.drawer.uninstall.error.notFound': 'Device or catalog item not found',
  'endpointAdmin.drawer.uninstall.error.conflict':
    'An uninstall is already in flight for this device + app',
  'endpointAdmin.drawer.uninstall.error.rejected':
    'Uninstall gate not passed (request not accepted)',
  'endpointAdmin.drawer.uninstall.error.dependency': 'Agent unreachable; retry after it reconnects',
  'endpointAdmin.drawer.uninstall.error.disabled': 'The uninstall feature is currently disabled',
  'endpointAdmin.drawer.uninstall.error.generic': 'Could not send the uninstall request',
  'endpointAdmin.drawer.uninstall.error.genericDetail':
    'The server returned no detail. Please try again later.',
  'endpointAdmin.drawer.uninstall.openRequests.heading': 'Uninstalls awaiting approval',
  'endpointAdmin.drawer.uninstall.openRequests.approveLink': 'Open in approval center',
  'endpointAdmin.drawer.uninstall.recentUninstalls.heading': 'Recent uninstalls',
  'endpointAdmin.drawer.uninstall.recentUninstalls.loading': 'Loading recent uninstalls…',
  'endpointAdmin.drawer.uninstall.recentUninstalls.empty': 'No uninstalls yet.',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.result': 'Result',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.verification': 'Verification',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.exitCode': 'Exit code',
  'endpointAdmin.drawer.uninstall.recentUninstalls.col.reportedAt': 'Time',
  'endpointAdmin.drawer.uninstall.state.PENDING_APPROVAL': 'Awaiting approval',
  'endpointAdmin.drawer.uninstall.state.APPROVED': 'Approved',
  'endpointAdmin.drawer.uninstall.state.QUEUED': 'Queued',
  'endpointAdmin.drawer.uninstall.state.CLAIMED': 'Claimed by agent',
  'endpointAdmin.drawer.uninstall.state.RUNNING': 'Running',
  'endpointAdmin.drawer.uninstall.state.TERMINAL': 'Completed',
  'endpointAdmin.drawer.uninstall.resultStatus.SUCCEEDED_VERIFIED': 'Succeeded (verified)',
  'endpointAdmin.drawer.uninstall.resultStatus.SUCCEEDED_VERIFIED.aria':
    'Uninstall succeeded and the software was verified absent',
  'endpointAdmin.drawer.uninstall.resultStatus.SKIP_ALREADY_ABSENT': 'Skipped (already absent)',
  'endpointAdmin.drawer.uninstall.resultStatus.SKIP_ALREADY_ABSENT.aria':
    'Pre-check did not find the software; uninstall was not run',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_VERIFY_GHOST': 'Failed (still present)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_VERIFY_GHOST.aria':
    'The command looked successful but the software is still detected after uninstall',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_EXIT': 'Failed (exit code)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_EXIT.aria':
    'The uninstall command returned a non-zero exit code and absence could not be confirmed',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_RESIDUE': 'Partial (residue)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_RESIDUE.aria':
    'A file is present after uninstall but the hash/version mismatches (residue)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_INCONCLUSIVE': 'Partial (inconclusive)',
  'endpointAdmin.drawer.uninstall.resultStatus.PARTIAL_INCONCLUSIVE.aria':
    'Post-uninstall verification was inconclusive; absence could not be asserted',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_PRECHECK_INCONCLUSIVE':
    'Failed (pre-check inconclusive)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_PRECHECK_INCONCLUSIVE.aria':
    'Pre-check probe error; failed closed (uninstall was not run)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_PLATFORM':
    'Failed (unsupported platform)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_PLATFORM.aria':
    'Non-Windows / no winget platform; uninstall is unsupported',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_VERIFICATION':
    'Failed (unsupported verification)',
  'endpointAdmin.drawer.uninstall.resultStatus.FAILED_UNSUPPORTED_VERIFICATION.aria':
    'Catalog detection rule type is not supported for uninstall verification',
  'endpointAdmin.drawer.uninstall.resultStatus.unknown.aria':
    'Unknown result code (raw value shown)',
  'endpointAdmin.drawer.uninstall.verification.ABSENT_VERIFIED': 'Absent (verified)',
  'endpointAdmin.drawer.uninstall.verification.ABSENT_VERIFIED.aria':
    'The detection probe authoritatively verified the software is absent',
  'endpointAdmin.drawer.uninstall.verification.PRESENT_VERIFIED': 'Present (verified)',
  'endpointAdmin.drawer.uninstall.verification.PRESENT_VERIFIED.aria':
    'The detection probe verified the software is still present',
  'endpointAdmin.drawer.uninstall.verification.RESIDUE_PRESENT': 'Residue present',
  'endpointAdmin.drawer.uninstall.verification.RESIDUE_PRESENT.aria':
    'The detection probe found residue (partial presence)',
  'endpointAdmin.drawer.uninstall.verification.VERIFY_INCONCLUSIVE': 'Inconclusive',
  'endpointAdmin.drawer.uninstall.verification.VERIFY_INCONCLUSIVE.aria':
    'The detection probe was inconclusive / errored / unsupported',
  'endpointAdmin.drawer.uninstall.verification.NOT_RUN': 'Not run',
  'endpointAdmin.drawer.uninstall.verification.NOT_RUN.aria':
    'Verification was not run (already-absent skip case)',
  'endpointAdmin.drawer.uninstall.verification.unknown.aria':
    'Unknown verification code (raw value shown)',
  'endpointAdmin.uninstallApproval.heading': 'Uninstall approval',
  'endpointAdmin.uninstallApproval.ownerExceptionSubtitle':
    'This request has a time-limited TEST owner exception. This is not independent second-administrator approval.',
  'endpointAdmin.uninstallApproval.ownerException':
    'TEST owner exception for this request only. Valid until:',
  'endpointAdmin.uninstallApproval.subtitle':
    'Approve this uninstall request as a second admin. The proposer cannot approve (maker-checker).',
  'endpointAdmin.uninstallApproval.loading': 'Loading request…',
  'endpointAdmin.uninstallApproval.notFound': 'Uninstall request not found or no longer open.',
  'endpointAdmin.uninstallApproval.notPending':
    'This request is not awaiting approval; it cannot be approved.',
  'endpointAdmin.uninstallApproval.selfApproveBlocked':
    'You cannot approve an uninstall request you created.',
  'endpointAdmin.uninstallApproval.error.forbidden':
    'You are not authorized to approve this uninstall request (maker-checker).',
  'endpointAdmin.uninstallApproval.actorUnverified':
    'The active administrator identity could not be verified; approval is disabled.',
  'endpointAdmin.uninstallApproval.approved':
    'Uninstall request approved and the command dispatched.',
  'endpointAdmin.uninstallApproval.field.state': 'State',
  'endpointAdmin.uninstallApproval.field.createdBy': 'Created by',
  'endpointAdmin.uninstallApproval.field.requestId': 'Request ID',
  'endpointAdmin.uninstallApproval.field.proposeReason': 'Request reason',
  'endpointAdmin.uninstallApproval.reason.label': 'Approval reason (optional)',
  'endpointAdmin.uninstallApproval.reason.placeholder': 'e.g. security approval granted',
  'endpointAdmin.uninstallApproval.approve': 'Approve',
  'endpointAdmin.uninstallApproval.back': 'Back',

  // Faz 22.6 — VIEW_ONLY operator screen-observation viewer.
  'endpointAdmin.remoteView.title': 'Live Screen Observation (View-Only)',
  'endpointAdmin.remoteView.missingParams':
    'Missing session or stream id; cannot start observation.',
  'endpointAdmin.remoteView.badge.viewOnly': 'VIEW-ONLY',
  'endpointAdmin.remoteView.badge.recordingOff': 'RECORDING OFF',
  'endpointAdmin.remoteView.badge.attended': 'Attended',
  'endpointAdmin.remoteView.status.awaitingAuth': 'Preparing secure session…',
  'endpointAdmin.remoteView.status.connecting': 'Connecting…',
  'endpointAdmin.remoteView.status.live': 'Live',
  'endpointAdmin.remoteView.status.closed': 'Session closed',
  'endpointAdmin.remoteView.status.error': 'Connection error',
  'endpointAdmin.remoteView.status.forbidden': 'You are not authorized to view this session',
  'endpointAdmin.remoteView.status.busy': 'Another operator is viewing this session',
  'endpointAdmin.remoteView.stop': 'Stop Viewing',
  'endpointAdmin.remoteView.alt': 'Remote device screen (live frame)',
  'endpointAdmin.remoteView.waiting': 'Waiting for the first frame…',
  'endpointAdmin.remoteView.frameCount': 'Frames',
  'endpointAdmin.remoteView.lastFrame': 'Last frame',
  'endpointAdmin.remoteView.noInputNote':
    'This view is observation-only — mouse/keyboard input is not forwarded to the remote device.',

  // Faz 22 product-surface Overview dashboard (platform-web #922, slice S5 — Codex GO).
  'endpointAdmin.nav.section.overview': 'Overview',
  'endpointAdmin.nav.overview': 'Dashboard',
  'endpointAdmin.overview.title': 'Overview',
  'endpointAdmin.overview.subtitle':
    'Fleet, compliance, enrollment and release drafts at a glance.',
  // Shared card state strings. Error/forbidden/not-enabled classification now
  // comes from the shared CapabilityState (endpointAdmin.capabilityState.*).
  'endpointAdmin.overview.state.retry': 'Retry',
  'endpointAdmin.overview.state.updating': 'Updating…',
  'endpointAdmin.overview.state.loading': 'Loading…',
  'endpointAdmin.overview.state.empty': 'None found',
  // Showing cached data while a background refresh failed (must-fix 2).
  'endpointAdmin.overview.state.staleError': 'Showing last data; refresh failed',
  // Card 1 — Fleet status. STALE = "delayed contact" (never "stale inventory").
  'endpointAdmin.overview.fleet.title': 'Fleet status',
  'endpointAdmin.overview.fleet.managedTotal': 'Managed devices',
  'endpointAdmin.overview.fleet.online': 'Online',
  'endpointAdmin.overview.fleet.stale': 'Delayed contact',
  'endpointAdmin.overview.fleet.offline': 'Offline',
  'endpointAdmin.overview.fleet.pendingEnrollment': 'Pending enrollment',
  'endpointAdmin.overview.fleet.decommissioned': 'Decommissioned',
  // Card 2 — Compliance risks (no combined "% compliant" score; each metric separate).
  'endpointAdmin.overview.compliance.title': 'Compliance risks',
  'endpointAdmin.overview.compliance.nonCompliant': 'Non-compliant',
  'endpointAdmin.overview.compliance.unauthorized': 'Unauthorized',
  'endpointAdmin.overview.compliance.unknown': 'Unknown',
  // Card 3 — Critical compliance gaps (OBSERVED devices only, not fleet-wide).
  'endpointAdmin.overview.gaps.title': 'Critical compliance gaps',
  'endpointAdmin.overview.gaps.metric': 'Devices with gaps',
  // {window} = human-readable window derived from the response's
  // filterEcho.freshnessWindow (NOT the request constant). Gap types are
  // translated from the gapType.* keys.
  'endpointAdmin.overview.gaps.freshness': 'Devices observed within {window} · as of {computedAt}',
  'endpointAdmin.overview.gaps.window.days': '{n} days',
  'endpointAdmin.overview.gaps.window.hours': '{n} hours',
  'endpointAdmin.overview.gaps.observedNote': 'Observed devices only (not fleet-wide)',
  // Card 4 — Enrollment health.
  'endpointAdmin.overview.enrollment.title': 'Enrollment health',
  'endpointAdmin.overview.enrollment.pending': 'Pending',
  'endpointAdmin.overview.enrollment.expired': 'Expired',
  'endpointAdmin.overview.enrollment.consumed': 'Consumed',
  // Card 5 — Release drafts pending approval.
  'endpointAdmin.overview.drafts.title': 'Release drafts pending approval',
  'endpointAdmin.overview.drafts.agentUpdates': 'Agent-update drafts',
  'endpointAdmin.overview.drafts.softwareBundles': 'Software-bundle drafts',
  'endpointAdmin.overview.drafts.total': 'Total drafts',
  // Card 6 — Recent activity (a list card, not a total-count KPI).
  'endpointAdmin.overview.activity.title': 'Recent activity',
  'endpointAdmin.overview.activity.viewAll': 'View all',
  'endpointAdmin.overview.activity.empty': 'No activity yet',
  'endpointAdmin.overview.activity.unknownActor': 'Unknown',
  // Faz 22 S4a — shared CapabilityState (classifyCapabilityError kinds).
  // Endpoint-specific classification surfaces here in one honest voice; no raw error body in the UI.
  'endpointAdmin.capabilityState.empty.title': 'No records',
  'endpointAdmin.capabilityState.empty.description': 'There are no records to show in this view.',
  'endpointAdmin.capabilityState.forbidden.title': "You don't have access",
  'endpointAdmin.capabilityState.forbidden.description':
    'You are not authorized to view this surface. Contact your administrator for access.',
  'endpointAdmin.capabilityState.notEnabled.title': 'Feature not enabled',
  'endpointAdmin.capabilityState.notEnabled.description':
    'This feature is not enabled in this environment.',
  'endpointAdmin.capabilityState.disabled.title': 'Feature disabled',
  'endpointAdmin.capabilityState.disabled.description':
    'This feature is switched off in this deployment.',
  'endpointAdmin.capabilityState.temporarilyUnavailable.title': 'Temporarily unavailable',
  'endpointAdmin.capabilityState.temporarilyUnavailable.description':
    "The service can't be reached right now. Try again shortly.",
  'endpointAdmin.capabilityState.error.title': 'Could not load data',
  'endpointAdmin.capabilityState.error.description': 'Something went wrong. You can try again.',
  'endpointAdmin.capabilityState.retry': 'Retry',
  // Faz 22 S4b — shared MANAGE-permission hint (so a VIEW-only user sees WHY a
  // disabled action is disabled). One domain-agnostic key; not borrowed per-page.
  // Talks ONLY about ACTION permission — does NOT claim "you can view", since the
  // same page may be showing a 403/forbidden CapabilityState from its own endpoint
  // (Codex S4b P1: a coarse VIEW signal ≠ page-specific can_view). No contradiction.
  'endpointAdmin.authz.manageRequired': 'Manage access is required to make changes.',
};

function resolveLocale(): 'tr' | 'en' {
  if (typeof navigator === 'undefined') return 'tr';
  const lang = (navigator.language || 'tr').slice(0, 2).toLowerCase();
  return lang === 'en' ? 'en' : 'tr';
}

/** Known UI locales for this MFE. */
export type EndpointAdminLocale = 'tr' | 'en';

/**
 * Build a standalone `t(key)` accessor for an explicit locale. Mirrors
 * the hook's lookup semantics (missing key → literal fallback) but
 * without the React/`navigator` dependency, so non-React callers (e.g.
 * the CSV column builder) and unit tests can resolve labels
 * deterministically.
 */
export function createEndpointAdminT(locale: EndpointAdminLocale): (key: string) => string {
  const dict = locale === 'en' ? DICT_EN : DICT_TR;
  return (key: string): string => (dict as Record<string, string>)[key] ?? key;
}

export function useEndpointAdminI18n() {
  const locale = resolveLocale();
  return {
    /**
     * Forward-compatible: `key` accepts any string so that placeholder
     * keys for future tier scopes don't break the build. Missing keys
     * fall through to the literal value (visible during development).
     */
    t: createEndpointAdminT(locale),
    locale,
  };
}
