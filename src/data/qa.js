export const QA_ITEMS = [
    {
        id: 'free-trial',
        question: '免費試用怎麼開始？需要信用卡嗎？',
        answer: '每個方案都含 14 天免費試用，不需信用卡。註冊後即可使用完整功能；試用結束前若未選擇方案，帳號會停在唯讀狀態，資料仍會保留。',
    },
    {
        id: 'data-migration',
        question: '既有客戶資料可以搬過來嗎？',
        answer: '可以。支援以 CSV 匯入聯絡人、公司與交易階段，也能從常見 CRM 匯出檔對應欄位。Pro 與 Enterprise 可請客服協助對應與試匯入，確認無誤後再正式切換。',
    },
    {
        id: 'plan-differences',
        question: 'Starter、Pro 與 Enterprise 差在哪裡？',
        answer: 'Starter 適合 3 人以下的小團隊，含基礎管線與 Email 整合。Pro 開放無限使用者、自動化、LINE 與 Slack 整合，以及進階報表。Enterprise 在 Pro 之上提供 SSO、稽核日誌、SLA 與專屬客戶成功經理。',
    },
    {
        id: 'integrations',
        question: '可以串接哪些第三方工具？',
        answer: 'Starter 可整合 Email。Pro 另支援 LINE、Slack 與 API。Enterprise 可依需求開發自訂整合。串接後的活動會回寫到同一筆客戶資料，避免業務在多個工具間手動複製。',
    },
    {
        id: 'data-security',
        question: '客戶資料如何受到保護？',
        answer: '傳輸與儲存皆加密，權限可依角色限制可查看的客戶與欄位。Enterprise 另含進階資安、稽核日誌與 SSO / SAML。正式採用前可簽訂資料處理協議，說明資料存放與存取方式。',
    },
];
