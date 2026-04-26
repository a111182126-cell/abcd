export default function Travel() {
  return (
    <div className="bg-white py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-6xl font-light text-gray-400 mb-12 text-center tracking-[0.2em]">旅遊文字</h1>
        
        <div className="border-l-4 border-yellow-500 pl-6 mb-12">
          <h2 className="text-2xl font-bold mb-4">IN 印度：九人「極限露宿與靈魂衝擊」六日全記錄</h2>
        </div>

        <div className="space-y-12 text-lg text-gray-700 leading-relaxed">
          <section>
            <h3 className="text-xl font-bold bg-gray-100 px-4 py-1 inline-block mb-4">一、企劃基本資訊</h3>
            <ul className="space-y-2 list-none">
              <li><strong>日期：</strong>2024/04/02 (四) — 2024/04/07 (二)</li>
              <li><strong>地點：</strong>德里 (Delhi) 舊城、瓦拉納西 (Varanasi) 恆河邊</li>
              <li><strong>人數：</strong>9人 (需分3組輪流守夜，確保住宿安全)</li>
              <li><strong>總預算(單人)：</strong>約 NT$ 34,000 - 36,000 (含機票、保險)</li>
            </ul>
          </section>

          <section>
            <h3 className="text-xl font-bold bg-gray-100 px-4 py-1 inline-block mb-4">二、詳細行程表</h3>
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-gray-900 border-b pb-1 mb-2">Day 1 (4/2)：墜落德里、火車隨地宿</h4>
                <p>15:00 抵達德里 IGI 機場，搭德里火車往舊德里火車站 (NDLS)。</p>
                <p>22:00 露宿NDLS火車站平台，9 人圍成一圈保護隨身財物。</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 border-b pb-1 mb-2">Day 3 (4/4)：死亡之城，枕著恆河入睡</h4>
                <p>05:00 抵達瓦拉納西，穿過巷弄牛糞區，抵達恆河邊階梯 (Ghats)。</p>
                <p>18:00 參加恆河晚祭 (Ganga Aarti)，感受信仰的靈魂衝擊。</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 border-b pb-1 mb-2">Day 6 (4/7)：文明的回歸，機場大洗澡</h4>
                <p>搭乘長途火車返抵德里。到機場大洗澡洗去六天的塵埃與感觸。</p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-xl font-bold bg-gray-100 px-4 py-1 inline-block mb-4">三、預算分配表 (單人)</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="border p-2 text-left">項目</th>
                    <th className="border p-2 text-left">估算金額 (TWD)</th>
                    <th className="border p-2 text-left">說明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border p-2">國際機票</td>
                    <td className="border p-2">$32,000</td>
                    <td className="border p-2">清明週末期間之必要支出</td>
                  </tr>
                  <tr>
                    <td className="border p-2">交通</td>
                    <td className="border p-2">$1,500</td>
                    <td className="border p-2">火車、火車臥鋪</td>
                  </tr>
                  <tr>
                    <td className="border p-2">住宿</td>
                    <td className="border p-2">$0</td>
                    <td className="border p-2">露宿月台、地毯、天台等</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
