# OpenCode on Termux (Android)

本文件记录在 Termux 上运行本 fork（`termux-support` 分支）的终端交互注意事项。

## 1. 终端按键栏：把用不到的键换成 `KEYBOARD`

Termux 的 extra-keys 屏幕按键栏是操作 OpenCode TUI 的主要按键来源。某个常见的默认布局（Termux 改版/ZeroTermux）是：

```
ESC  TAB  CTRL  ALT   -   ↑  ENTER
INS  END  SHIFT  :    ←   ↓   →
```

在手机上，`ALT`、`INS`、`END` 这类桌面键盘的键几乎用不到；而在 Termux 里，OpenCode 默认开启鼠标捕获时，点屏幕不会自动弹出软键盘（需要先点屏幕让输入框聚焦，再去点键盘按钮）。

推荐把 extra-keys 里的 `ALT` 换成 `KEYBOARD`（Termux 内置特殊键，点一下呼出/收起软键盘，不经过输入法）：

在 `~/.termux/termux.properties` 末尾添加：

```properties
extra-keys = [['ESC','TAB','CTRL','KEYBOARD','-','UP','ENTER'], \
              ['INS','END','SHIFT',':','LEFT','DOWN','RIGHT']]
```

然后重载：

```bash
termux-reload-settings
```

注意：`extra-keys` 会整体替换默认布局。请按自己屏幕上实际的键名照抄，只把想换掉的键替换为 `KEYBOARD`。

## 2. 不要在 Termux 上关闭 TUI 的鼠标捕获（`mouse: false`）

在 `~/.config/opencode/cli.json` 里设 `"mouse": false`（或环境变量 `OPENCODE_DISABLE_MOUSE=1`）看起来能解决“点两下才弹输入法”，但在 Termux 上有副作用，不推荐：

- TUI 收不到点击事件，屏幕界面点不动；
- 手指滑动会被降级成方向键事件：在 prompt 里触发历史切换，而不是滚动消息区（见上游 issue #35295）。

因此 Termux 上建议保持 `mouse: true`（默认），用上面第 1 节的 `KEYBOARD` 键呼出输入法。

## 3. 其它按键注意

- Termux 软键盘发不出 `shift+tab`，默认的 `agent.cycle`（切换 build/plan）在手机键盘上按不出来。
  v2 里 `tab` 默认未绑定，可以在 `~/.config/opencode/cli.json` 里把 `agent.cycle` 绑到 `tab`：

  ```json
  { "keybinds": { "agent.cycle": "tab" } }
  ```

  或者直接按 `<leader>a`（默认 leader 是 `ctrl+x`）从列表里选 agent。
- 方向键 `UP` / `DOWN` 在 prompt 里是历史切换，在消息区是上下文导航；查看长对话上下文本更推荐用 `PGUP` / `PGDN`（`session.page.up` / `session.page.down`）。
