# DuskSwitch privacy

DuskSwitch runs in Chrome. It has no developer-operated backend, analytics, ads or account system.

- **Page access.** The extension runs on ordinary HTTP and HTTPS pages, including frames. It inspects the DOM, visible text lengths, computed colors, stylesheets and selected images to adjust contrast. While adapting a page, it observes dynamic styles and shadow roots. Page scripts can observe the resulting style changes.
- **Network.** To inspect resources across origins, the service worker may request page-referenced CSS and images again with `credentials: 'omit'`. The resource server can see the requested URL, including any existing query parameters, and normal network metadata such as the requesting IP address. No page content is sent to a DuskSwitch service.
- **Storage.** Preferences and hostnames you explicitly override are stored in `chrome.storage.local`. The extension does not request the history permission or maintain a persistent list of page visits. Tab status and resource caches in the worker are temporary. Chrome may also cache HTTP responses.
- **Control.** Remove an override in the popup under Site overrides. Use Chrome’s extension settings to restrict access or uninstall the extension and clear its local settings.

## 中文说明

暮色在浏览器中运行，没有开发者后台、统计服务、广告或账号系统。

- **网页访问**　扩展在普通 HTTP 和 HTTPS 网页及其子框架中检查页面结构、可见文字长度、实际颜色、样式表和部分图片，以便调整对比度。适配时也会监听动态样式和影子 DOM。网页脚本可以观察到样式变化。
- **网络**　为处理跨域资源，后台可能以 `credentials: 'omit'` 重新请求页面引用的样式表和图片。资源服务器仍可看到原始网址及其中已有的查询参数、请求 IP 等常规网络信息。没有网页内容被发送到暮色的服务端。
- **存储**　偏好设置和手动添加的主机名保存在 `chrome.storage.local`。扩展不申请浏览历史权限，也不持久保存访问记录。后台的标签页状态和资源缓存是临时的，Chrome 也可能缓存网络响应。
- **管理**　在弹窗的「网站例外」中可删除单站设置。可在 Chrome 扩展程序管理页限制访问权限，或卸载扩展并清除其本地设置。
