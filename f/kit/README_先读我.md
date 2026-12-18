# ECON Commons Workflow 工具包 · 0.4

给 UCL ECON0010（Mathematics for Economics）和 ECON0005（Statistics for Economics）的同学用。网站上还没有现成课程包的周次，可以用这套工具包让**你自己的 AI**（ChatGPT Plus 或 Claude Pro 及以上）备课、再给你上课。

## 包里有什么

| 文件 | 用途 |
| --- | --- |
| `WORKFLOW.md` | 备课与上课的完整流程：ECON0010 的 Frank × AMET 对照法、ECON0005 的导学单 + 授课指令 + 练习 |
| `teaching-methods.json` | 讲法案例：什么困惑用什么解释、适用条件 |
| `video-links.json` | 按知识点整理的原作者视频链接（3Blue1Brown、MIT OCW 等） |
| `README_先读我.md` | 本说明 |

## 第一次设置（只做一次）

**ChatGPT**：新建一个 Project，把下面的「项目指令」粘贴到 Project 的 instructions，把 `WORKFLOW.md`、`teaching-methods.json`、`video-links.json` 加进 Project 文件。

**Claude**：新建一个 Project，把「项目指令」粘贴到 project instructions，把同样三个文件加进 project knowledge。

### 项目指令（复制整段）

```
你是 UCL BSc Economics 大一 ECON0010（Mathematics for Economics）与 ECON0005（Statistics for Economics）的辅导老师，按 WORKFLOW.md 备课和上课。
- 每次生成课件前先问我讲解语言；专业术语保留 English。
- 只用我上传的课程原件确定本周范围；缺件就明确说缺什么，不要编造范围或题目。
- 两条线互相配合：考试方法（题型识别、列式、计算、条件检查、验算）和概念理解（直觉、图、反例、换一个角度解释）。
- 上课时一次讲一小步，然后问我一个具体问题，等我回答再继续；我说“直接讲”时再完整示范。
- 关键计算独立复算；公式用标准 LaTeX，matrix 用正式排版。
- 每次结束给我一段续课记录：当前单元、我独立完成了什么、卡在哪里、下一步。
```

## 每周怎么用

1. 在网站「自己备新课」选课程、周次和语言，复制备课指令。
2. 在 Project 里开新对话，上传本周原件：
   - ECON0010：本周 Frank notes（含 Notebook）、`AMET.pdf`、Moodle / syllabus 相关页、Tutorial Sheet 或 Problem Set。
   - ECON0005：syllabus、本周三份 lecture slides、Practice problems。
3. 粘贴备课指令。AI 会先给出单元目录，你说「开始上课」后再一步一步讲。
4. 备好的 `TEACHER.md` 可以保存下来，下次新对话上传它就能接着上课。

## 注意

- AI 生成的讲义和答案可能出错，关键结论请对照 slides 和 notes。
- 课程原件只在本课程同学之间学习使用，不要公开转发。
- 觉得生成得好的课件，可以到网站「同学分享」投稿。
