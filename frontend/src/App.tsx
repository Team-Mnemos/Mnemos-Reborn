// 定义 App 组件；它是当前前端应用的根组件，负责渲染用户打开网页后看到的第一个界面。
function App() {
  // 定义箭头按钮的点击处理函数；之后我们会把“初始设定引导流程”接到这里。
  const handleStartSetup = () => {
    // 临时在浏览器控制台输出提示，方便确认点击事件已经正常绑定。
    console.log('Initial setup flow will be connected here later.');
  };

  // 返回这次要渲染到页面上的 React 结构；这里使用 JSX 写法描述欢迎页的 HTML 结构。
  return (
    // main 表示页面的主要内容区域；welcome-screen 这个类名会在 styles.css 中控制整屏布局和背景。
    <main className="welcome-screen">
      {/* section 用来包住欢迎内容；aria-labelledby 让辅助技术知道这个区域由下面的标题命名。 */}
      <section className="welcome-panel" aria-labelledby="welcome-title">
        {/* 这行小标题用于传达产品调性，比主标题更轻，不会抢走欢迎语的视觉重点。 */}
        <p className="welcome-kicker">AI Language Companion</p>

        {/* h1 是页面最重要的标题；id 会被 section 的 aria-labelledby 引用，提高可访问性。 */}
        <h1 id="welcome-title">Welcome to Mnemos-Reborn</h1>

        {/* button 是后续进入初始设定流程的入口；现在先只负责展示箭头和响应点击。 */}
        <button
          className="start-button"
          type="button"
          aria-label="Start initial setup"
          onClick={handleStartSetup}
        >
          {/* span 单独包住箭头，方便在 CSS 中独立调整箭头大小和位置。 */}
          <span className="arrow-symbol" aria-hidden="true">
            ↓
          </span>
        </button>
      </section>
    </main>
  );
}

// 导出 App 组件；main.tsx 会导入它，并把它挂载到浏览器页面中。
export default App;
