"use strict";
const product="Gatita";
const images=["home", "settlement", "review"];
const copy={
  "ko": [
    [
      "언어",
      "브라우저 언어",
      "앱 소개",
      "릴리스 노트",
      "정식 릴리스",
      "실기기 검증이 남아 있어요. 업데이트 전에 기록을 백업하세요. 자동 오류 전송은 꺼져 있어요.",
      "기록 화면 예시",
      "기기에 저장",
      "한국어 예시 화면",
      "웹 장부 체험",
      "브라우저에만 저장하는 샘플입니다. 실제 개인정보를 입력하지 마세요."
    ],
    [
      "같이 탄 만큼, 정확하게 나눠요",
      "출근 2,500원, 퇴근 3,000원. 두 번 탄 날은 5,500원이에요. 요금이 바뀌어도 탑승할 때의 금액으로 정산해요.",
      "탑승 기록",
      "정산",
      "금액 검토",
      "멤버와 방향을 골라 한 번의 탑승을 기록해요.",
      "이번 청구와 이전 미입금을 나눠 확인해요.",
      "날짜별 요금을 검토해요. 입금 확인은 장부에만 반영되고 실제 이체는 없어요."
    ]
  ],
  "en": [
    [
      "Language",
      "Browser language",
      "Read the overview",
      "Release notes",
      "Official release",
      "Physical device testing is pending. Back up your data before updating. Automatic error reporting is disabled.",
      "Screen previews",
      "Stored on your device",
      "Screenshots in Korean",
      "Try the web ledger",
      "Sample data stays in this browser. Do not enter personal information."
    ],
    [
      "Split the cost, ride by ride",
      "₩2,500 to work and ₩3,000 back adds up to ₩5,500. Each ride keeps its original fare, even after prices change.",
      "Log a ride",
      "Settle up",
      "Review fares",
      "Choose the passenger and direction to log a trip.",
      "Check new charges separately from previous unpaid balances.",
      "Review the fare for each trip. Marking a payment updates the ledger only. No money moves."
    ]
  ],
  "ja": [
    [
      "言語",
      "ブラウザの言語",
      "アプリの紹介",
      "リリースノート",
      "正式リリース",
      "実機での検証はこれからです。更新前にバックアップしてください。エラーの自動送信は無効です。",
      "画面例",
      "端末に保存",
      "韓国語版の画面例",
      "ウェブ版を試す",
      "サンプルはこのブラウザにのみ保存されます。個人情報は入力しないでください。"
    ],
    [
      "乗った分だけ、わかりやすく精算",
      "行きは2,500ウォン、帰りは3,000ウォンで合計5,500ウォン。料金を変更しても、過去の乗車分は当時の金額で計算します。",
      "乗車記録",
      "精算",
      "料金確認",
      "乗った人と行き先の方向を選んで記録します。",
      "今回の請求分と以前の未払い分を分けて確認します。",
      "乗車ごとの料金を確認します。入金のチェックは台帳にのみ反映され、実際の送金は行われません。"
    ]
  ],
  "fr": [
    [
      "Langue",
      "Langue du navigateur",
      "Présentation",
      "Notes de version",
      "Version officielle",
      "Tests sur appareil à venir. Sauvegardez vos données avant la mise à jour. L’envoi automatique des erreurs est désactivé.",
      "Aperçu des écrans",
      "Stockage sur l’appareil",
      "Captures en coréen",
      "Essayer le carnet web",
      "Les données de démonstration restent dans le navigateur. Ne saisissez aucune donnée personnelle."
    ],
    [
      "Partagez les frais trajet par trajet",
      "2 500 ₩ à l’aller et 3 000 ₩ au retour font 5 500 ₩. Chaque trajet garde son tarif d’origine, même si les prix changent.",
      "Trajets",
      "Décompte",
      "Vérification",
      "Choisissez le passager et le sens du trajet pour l’enregistrer.",
      "Distinguez les frais récents des impayés précédents.",
      "Vérifiez chaque tarif. Marquer un règlement met à jour le carnet sans transférer d’argent."
    ]
  ],
  "de": [
    [
      "Sprache",
      "Browsersprache",
      "Zur App",
      "Versionshinweise",
      "Offizielle Version",
      "Gerätetests stehen noch aus. Sichere deine Daten vor dem Update. Die automatische Fehlerübermittlung ist deaktiviert.",
      "Bildschirmvorschau",
      "Auf dem Gerät gespeichert",
      "Beispiele auf Koreanisch",
      "Webversion testen",
      "Die Beispieldaten bleiben in diesem Browser. Bitte keine persönlichen Daten eingeben."
    ],
    [
      "Fahrtkosten fair aufteilen",
      "2.500 ₩ für die Hinfahrt und 3.000 ₩ für die Rückfahrt ergeben 5.500 ₩. Auch nach Preisänderungen gilt der Fahrpreis vom jeweiligen Tag.",
      "Fahrten",
      "Abrechnung",
      "Beträge",
      "Wähle die mitfahrende Person und die Richtung aus.",
      "Prüfe neue Kosten und offene Beträge getrennt.",
      "Kontrolliere jede Fahrt. Das Bestätigen einer Zahlung aktualisiert nur das Fahrtenbuch und überweist kein Geld."
    ]
  ]
};
const releaseNotes={
  "ko": [
    "기존 GitHub 배포판을 사용 중이라면 앱을 삭제하지 말고 새 APK로 업데이트하세요. 앱 서명은 그대로 유지했습니다.",
    "## 달라진 점",
    "- 저장 실패 후 다시 입력해도 같은 탑승이 두 번 기록되지 않도록 수정했습니다. 파티를 바꾼 직후 취소해도 원래 파티에만 반영합니다.",
    "- 기본 정산 범위에 지난달 미정산 탑승을 포함합니다. 취소한 탑승은 CSV 합계에서 제외합니다.",
    "- 기록은 한 페이지에 50건씩 표시합니다. CSV에는 선택한 기간 전체를 담습니다. 긴 이름과 메모도 작은 화면에서 읽기 쉽게 바꿨습니다.",
    "## 기록과 백업",
    "같이타는 장부를 기기에만 저장합니다. 로그인과 서버 동기화는 지원하지 않습니다. 입금 확인은 장부에만 반영되며 돈이 이체되지 않습니다. 백업을 복원하면 현재 장부를 교체합니다. 먼저 설정에서 기존 기록을 백업하세요. 백업 비밀번호는 별도로 보관하세요. CSV는 암호화되지 않습니다.",
    "## 언어와 오류 보고",
    "휴대폰의 선호 언어 중 지원하는 첫 번째 언어를 사용합니다. 지원하는 언어가 없으면 영어로 표시합니다. 앱에서 위 다섯 언어 중 하나를 선택하거나 자동 설정으로 돌아갈 수 있습니다.",
    "이번 버전은 오류 보고를 자동으로 전송하지 않습니다.",
    "## 실기기 확인 예정",
    "앱과 위젯을 번갈아 사용한 뒤 기록을 대조하고, 저장 실패 후 재시도와 복원 취소, 화면 회전 후 입력 내용 유지를 확인합니다."
  ],
  "en": [
    "If you installed the previous GitHub build, update it with the new APK without uninstalling the app. The signing certificate is unchanged.",
    "## What changed",
    "- Retrying a failed save no longer creates a duplicate ride. Undoing a ride just after changing groups affects the original group only.",
    "- The default billing period now includes unbilled rides from the previous month. Canceled rides no longer count toward CSV totals.",
    "- History shows 50 rides per page. CSV exports cover the entire selected period. Long names and notes are easier to read on small screens.",
    "## Your records and backups",
    "Gatita keeps your ledger on the device. Sign-in and server sync are unavailable. Marking a payment updates the ledger without transferring money. Restoring a backup replaces the current ledger. Back up your records in Settings first. Keep the backup password separately. CSV files are unencrypted.",
    "## Language and error reporting",
    "The app uses the first supported language in your phone’s preferences and falls back to English if none match. You can select any of the five languages above in the app or switch back to automatic selection.",
    "This release does not send automatic error reports.",
    "## Still to test on a phone",
    "Alternating between the app and widget, retrying failed saves, canceling a restore and keeping drafts when rotating the screen."
  ],
  "ja": [
    "GitHub で配布した前のバージョンをお使いの場合、アプリを削除せずに新しい APK で更新してください。署名証明書は同じです。",
    "## 主な変更点",
    "- 保存に失敗して再入力しても、同じ乗車が二重に記録されないようにしました。グループを切り替えた直後に乗車を取り消しても、元のグループだけに反映されます。",
    "- 前月の未精算の乗車も初期の精算対象に含まれます。取り消した乗車の料金はCSVの合計から除外されます。",
    "- 履歴は1ページに50件ずつ表示します。CSVには選択した期間すべての記録が含まれます。小さな画面でも長い名前やメモが読みやすくなりました。",
    "## 記録とバックアップ",
    "このバージョンでは端末内にのみ記録を保存します。ログインやサーバー同期は利用できません。入金確認は記録の更新のみで、送金は行いません。バックアップを復元すると現在の台帳が置き換わります。 先に設定から現在の記録をバックアップしてください。パスワードは別に保管してください。CSVは暗号化されません。",
    "## 言語とエラー報告",
    "端末の優先言語のうち、最も優先順位の高い対応言語を使います。対応言語がなければ英語で表示します。アプリ内で上記の5言語から選べます。自動設定にも戻せます。",
    "このバージョンでは、エラー報告を自動送信しません。",
    "## 今後の実機テスト",
    "アプリとウィジェットの交互操作、保存失敗後の再試行、復元の中止、画面回転後の入力内容の保持を確認します。"
  ],
  "fr": [
    "Si vous utilisez la version précédente publiée sur GitHub, installez le nouvel APK sans désinstaller l’application. Le certificat de signature reste le même.",
    "## Nouveautés",
    "- Après un échec d’enregistrement, une nouvelle tentative ne crée plus de trajet en double. Si vous changez de groupe puis annulez un trajet, seul le groupe d’origine est concerné.",
    "- Les trajets du mois précédent qui restent à facturer sont inclus par défaut. Les trajets annulés sont exclus des totaux du fichier CSV.",
    "- L’historique affiche 50 trajets par page. L’export CSV couvre toute la période sélectionnée. Les noms longs et les notes sont plus lisibles sur les petits écrans.",
    "## Données et sauvegardes",
    "Cette version conserve les données sur l’appareil. La connexion à un compte et la synchronisation avec un serveur sont indisponibles. Confirmer un paiement met à jour le carnet sans transférer d’argent. La restauration remplace le carnet actuel. Sauvegardez-le d’abord dans les paramètres. Conservez le mot de passe séparément. Les fichiers CSV ne sont pas chiffrés.",
    "## Langue et rapports d’erreurs",
    "L’application choisit la première langue prise en charge dans les préférences du téléphone. À défaut, elle utilise l’anglais. Vous pouvez choisir l’une des cinq langues ci-dessus dans l’application ou rétablir la sélection automatique.",
    "Cette version n’envoie aucun rapport d’erreur automatique.",
    "## Tests à réaliser sur téléphone",
    "Alterner entre l’application et le widget, réessayer après un échec d’enregistrement, annuler une restauration et vérifier la saisie après une rotation de l’écran."
  ],
  "de": [
    "Wenn du die vorherige GitHub-Version nutzt, installiere die neue APK als Update, ohne die App zu deinstallieren. Das Signaturzertifikat bleibt gleich.",
    "## Änderungen",
    "- Nach einem Speicherfehler führt ein erneuter Versuch zu keinem doppelten Eintrag mehr. Wenn du nach einem Gruppenwechsel eine Fahrt rückgängig machst, ändert sich nur die ursprüngliche Gruppe.",
    "- Die Abrechnung umfasst standardmäßig auch noch nicht abgerechnete Fahrten des Vormonats. Stornierte Fahrten zählen nicht mehr zur CSV-Gesamtsumme.",
    "- Der Verlauf zeigt 50 Fahrten pro Seite. Der CSV-Export umfasst den gesamten gewählten Zeitraum. Lange Namen und Notizen sind auf kleinen Bildschirmen leichter lesbar.",
    "## Daten und Sicherungen",
    "Diese Version speichert dein Fahrtenbuch auf dem Gerät. Anmeldung und Serversynchronisierung sind deaktiviert. Die Zahlungsbestätigung vermerkt den Eingang im Fahrtenbuch, ohne Geld zu überweisen. Eine Wiederherstellung ersetzt das aktuelle Fahrtenbuch. Sichere es zuerst in den Einstellungen. Bewahre das Passwort getrennt auf. CSV-Dateien sind unverschlüsselt.",
    "## Sprache und Fehlerberichte",
    "Die App verwendet die erste unterstützte Sprache in der Sprachliste deines Smartphones. Gibt es keine Übereinstimmung, erscheint die Oberfläche auf Englisch. In der App kannst du eine der fünf oben genannten Sprachen wählen oder zur automatischen Auswahl zurückkehren.",
    "Diese Version sendet keine automatischen Fehlerberichte.",
    "## Noch auf dem Smartphone zu prüfen",
    "App und Widget abwechselnd verwenden, nach einem Speicherfehler erneut speichern, die Wiederherstellung abbrechen und Eingaben nach dem Drehen des Bildschirms prüfen."
  ]
};
const credits={
  "ko": [
    "별도 라이선스가 있는 그림과 소프트웨어에는 해당 라이선스가 적용됩니다.",
    "외부 자료와 라이선스",
    ""
  ],
  "en": [
    "Third-party artwork and software remain under their respective licenses.",
    "Third-party notices",
    ""
  ],
  "ja": [
    "第三者の画像やソフトウェアには、それぞれのライセンスが適用されます。",
    "第三者の著作物とライセンス",
    ""
  ],
  "fr": [
    "Les illustrations et logiciels tiers restent soumis à leurs licences respectives.",
    "Licences des tiers",
    ""
  ],
  "de": [
    "Für Bilder und Software Dritter gelten die jeweiligen Lizenzen.",
    "Lizenzhinweise zu Drittinhalten",
    ""
  ]
};
const key=product.toLowerCase()+'.pages.language';
const langNames={ko:'한국어',en:'English',ja:'日本語',fr:'Français',de:'Deutsch'};
const get=id=>document.getElementById(id);
const supported=v=>Object.hasOwn(langNames,v);
const stored=()=>{try{return localStorage.getItem(key)}catch{return null}};
const preference=()=>[...(navigator.languages||[]),navigator.language].map(x=>String(x).toLowerCase().split(/[-_]/)[0]).find(supported)||'en';
const links='https://github.com/chuaknoel/Gatita-Releases/blob/main/';
const picker=get('language');
let mode=stored(), index=0;
const tabs=[...get('tabs').querySelectorAll('button')];
function render(){
 const locale=supported(mode)?mode:preference(), [ui,app]=copy[locale];
 document.documentElement.lang=locale;
 document.title=product+' | '+app[0];
 picker.setAttribute('aria-label',ui[0]);
 picker.replaceChildren(...Object.entries({auto:ui[1],...langNames}).map(([k,v])=>new Option(v,k)));
 picker.value=supported(mode)?mode:'auto';
 get('apk').textContent={"ko": "APK 다운로드", "en": "Download APK", "ja": "APK をダウンロード", "fr": "Télécharger l’APK", "de": "APK herunterladen"}[locale];
 get('title').textContent=app[0]; get('lead').textContent=app[1];
 get('overview').textContent=ui[2]; get('overview').href=links+(locale==='ko'?'README.md':'README.'+locale+'.md');
 get('notes').textContent=ui[3]; get('note-title').textContent=ui[3];
 get('body').replaceChildren(...releaseNotes[locale].map(line=>{
   const node=document.createElement(line.startsWith('## ')?'h3':'p');
   node.textContent=line.replace(/^## /,'').replace(/^- /,'• ');return node;
 }));
 get('stage').textContent=ui[4]; get('status').textContent=ui[5];
 const [terms,label,adaptation]=credits[locale];
 get('license').textContent=terms;
 get('thirdparty').textContent=label;
 get('tabs').setAttribute('aria-label',ui[6]); get('device').textContent=ui[7];
 get('sample').textContent=ui[8];
 if(get('demo')){get('demo').textContent=ui[9];get('local').textContent=ui[10]}
 tabs.forEach((b,i)=>{b.textContent=app[2+i];b.setAttribute('aria-pressed',String(index===i))});
 const screen=get('screen'); screen.src='./images/'+images[index]+'.png';screen.alt=app[2+index]+' · '+ui[8];
 get('caption').textContent=app[5+index];
}
picker.addEventListener('change',()=>{
 mode=picker.value;
 try{if(supported(mode))localStorage.setItem(key,mode);else localStorage.removeItem(key)}catch{}
 render();
});
tabs.forEach((button,i)=>button.addEventListener('click',()=>{index=i;render()}));
window.addEventListener('languagechange',()=>{if(!supported(mode))render()});
window.addEventListener('pageshow',e=>{if(e.persisted){mode=stored();render()}});
window.addEventListener('storage',e=>{if(e.key===key||e.key===null){mode=stored();render()}});
render();
