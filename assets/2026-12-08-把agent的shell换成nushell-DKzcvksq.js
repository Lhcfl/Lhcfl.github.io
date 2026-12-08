var e={frontmatter:{date:`2026-12-08T04:00:00`,title:`把 agent 的 shell 换成 nushell`,tags:[`AI`,`Agent`,`Nushell`],toc:!1,incomplete:!1,hidden:!1,displayThumbnail:!1,copyright:`CC BY-SA 4.0`,categories:[]},titleHtml:`把 agent 的 shell 换成 nushell`,html:`<p>最近把pi和deepseek harness的shell从bash换成了nushell。计划做这样的尝试看看效果。</p>
<!-- more -->
<details>
<summary>如何做到？</summary>
<p>pi：修改<code>settings.json</code>添加<code>"shellPath": "/run/current-system/sw/bin/nu"</code></p>
<p>dsh: 安装 <a href="https://github.com/YMRwithNoworry/dsh-nushell-only">https://github.com/YMRwithNoworry/dsh-nushell-only</a> 插件</p>
</details>
<p>在用deepseek v4.1f模型的时候我总是会发现一些问题，比如模型在“偷懒”，它把如何“顺手地完成任务”看得远远地比“正确的完成任务”要重要。比如我在让deepseek辅助修改latex论文，它会用<code>sed</code>工具进行一些魔法正则替换，然后直接编辑出错，导致编译错误，然后开始思考自己怎么写错了，再继续<code>sed</code>，继续<code>sed</code>…… 空转好几轮，耗时十分钟之后，终于意识到已经搞砸了，然后凭着记忆重写</p>
<p>显然latex根本就不是sed能编辑的东西。sed是基于正则表达式的编辑工具，latex不仅不是正则文法，甚至不是上下文无关文法，它是个上下文有关文法，都没法很好的产出AST这种东西，怎么能用sed编辑呢？显然deepseek并不聪明，它应该只考虑了sed适用于编辑，完全没想到sed适用<strong>编辑什么</strong>。</p>
<p>还有更多的问题。实际上，agent非常会写bash，它写bash几乎从不出错。那么为什么我要让它放弃会写的bash强制它用nushell？因为bash它写得太过顺手而根本不思考，于是经常会犯下一些因为不思考而犯下的错误，比如太注重局部性，完全忽略了自己编辑的部分最后会让全局代码变成什么样子。</p>
<p>是的，微软说只给astra bash，比给一堆harness更好——但其实这是对聪明的大模型而言。deepseek很显然蒸~了一大堆GPT语录，也开始学会了无比顺手地用bash搞花活，但是它没聪明到真的能用bash <strong>做好</strong>我要求它做的事情。</p>
<p>（那，为什么不把思考模式开高一点？因为太浪费token了而且过度思考的时候又会出现别的降智的问题）</p>
<p>今天是给agent换到nushell的第一天，还是让它修改latex，deepseek选择……</p>
<ul>
<li>写bash + python编辑，然后报错了，知道了这是nushell</li>
<li>于是，它不假思索地套了个<code>bash -c</code>想换成bash再来尝试</li>
<li>被dsh-nushell-only插件拦下来了，不让用bash</li>
<li>不死心还想再继续，又被拦下来了</li>
<li>于是它换成用edit工具编辑latex了。好笑的是，它一次就编辑对了</li>
<li>后面再让它编辑的时候，它也总是能快速的正确编辑。</li>
</ul>
<p>何意味嘛！你用harness提供的edit工具不是用得挺好的吗，一次就改对了！那你用啥bash套python啊？</p>
<p>让我继续体验几天，看看agent + nushell的配合情况。</p>`,headings:[]};export{e as default};