# 午夜旅館：消失的第零號房 V2｜學測密室推理版

第二版為獨立可執行的 Three.js 3D 遊戲。目標對象調整為高三（約 17–18 歲）學測國文複習學生。沒有 npm 或外部 CDN 需求，原版遊戲不受影響。

## 立即試玩（你已安裝 VS Code / Live Server）
1. 解壓縮新版 ZIP；不要解壓覆蓋第一版。
2. VS Code 選 File > Open Folder，開啟 Midnight-Hotel-v2（內有 index.html）。
3. 開啟 index.html，右鍵 Open with Live Server 或按 Go Live。若第一版正在執行，先停止，再開新版。
4. 首頁應顯示「高三學測國文挑戰 · Three.js 3D · 密室推理 V2」。
5. 點「開始新的調查」，閱讀四幕序章，開始探索。第二版存檔、題庫進度與第一版分開，無法互相匯入，第一版存檔不會被刪除。

若尚未安裝：[Visual Studio Code](https://code.visualstudio.com/)，Extensions 安裝 Ritwick Dey 的 Live Server。或已有 Python 的使用者在新版資料夾執行 `python -m http.server 8000`，開 http://localhost:8000/。請勿直接雙擊 index.html，瀏覽器可能阻擋 ES module、CSV。

## 操作
- 電腦 WASD／方向鍵；按住滑鼠右鍵或 Shift 加速；滑鼠左鍵拖曳旋轉，滾輪縮放。
- E 互動、H 華生、B 背包、J 筆記、M 地圖、V 視角、Esc 暫停。
- 手機／平板用搖桿、互動、跑步與視角按鈕；建議橫向。
- 樓梯：先完成本層解鎖，走到標有樓梯的門口、E → 選擇相鄰的已解鎖樓層 → 進入樓梯間。使用方向鍵或搖桿逐級走向另一端平台才切層；不再是自動爬樓動畫。想返回原樓層，回原本出入口按 E。
- 搜索階段不再顯示每件線索的精確位置，靠近才出現物件名稱。H 華生會暫時導航一份遺失的線索（25 秒）。
- 找齊證據，再回 NPC 進行問答。真正操作信件櫃密碼盤、保險箱密碼盤和齒輪控制台，終局選出證據。密碼與齒輪順序每局重抽，不要沿用前一局密碼。
- 答錯學測題會顯示解析並抽另一題；機關猜錯扣 8 秒。短題 45 秒、長篇或跨文本題 120 秒閱讀保護，超過後倒數恢復。二樓隨機支線事件完成可獲最多 30 秒。
- 結算可看國文正確率、機關與支線表現、所有作答順序、正確答案、解析與成就。

## 題庫
data/questions.csv 共 90 題（1F 25／2F 25／3F 25／0F 15）。學測風格單選題（自編與公版古典文本，非官方歷屆學測題），包含語境、成語、修辭、論證、現代文、古文、詩歌與跨文本。每局同一題不重複；跨局優先未曾抽到的題目，題庫用盡才循環。從老師或同學回饋再校訂，未經大考中心難度校準。

## 部署
與初版相同：進入自己的 GitHub repo，將 Midnight-Hotel-v2 資料夾內全部檔案與子資料夾上傳，使根目錄直接包含 index.html、main.js、style.css、data、src、assets、lib。
若要保留初版，可新建獨立 Public repo，例如 midnight-hotel-v2。Settings > Pages > Deploy from a branch > main / (root) > Save。查看 Settings > Pages 完成後顯示的網站。
正式上傳前請先確認試玩滿意；不需要立即覆蓋第一版。部署前如需發布教師提供的音效，請確認課堂素材授權。
官方文件：https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 測試現況
- 開發預覽 66 個檢查通過，其中有 22 個逐步核對踏面高度；另外驗證上樓、下樓、扶手碰撞、三層解鎖、隨機機關、答錯與換題、鎖盤、齒輪、證據板、隱藏真結局及歷史保存。
- 在瀏覽器實際按鍵爬樓並抵達二樓；序章華生 3D 特寫、密碼鎖及結算均有畫面驗查。測試環境使用相容投影（非硬體 WebGL）。
- images/v2 有新版開發測試截圖；QA 按鈕僅存在測試預覽，不在交付遊戲。images/v1 為第一版留存，勿誤用為第二版實機畫面。
- 真人使用者曾試玩第一版並提出修改意見。第二版仍須在實際 Windows、手機、平板和瀏覽器硬體 WebGL 測試，確認動作、走路速度、音效及閱讀時間。另需邀請兩位真人試玩並填入老師要求的紀錄。
