<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom" exclude-result-prefixes="atom">
  <xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

  <xsl:template match="/">
    <xsl:apply-templates select="rss/channel | atom:feed"/>
  </xsl:template>

  <xsl:template match="rss/channel | atom:feed">
    <xsl:variable name="title" select="title | atom:title"/>
    <xsl:variable name="description" select="description | atom:subtitle"/>
    <xsl:variable name="home" select="link | atom:link[@rel='alternate']/@href"/>
    <xsl:variable name="entries" select="item | atom:entry"/>
    <xsl:variable name="prefix" select="substring-before(substring-after(/processing-instruction('xml-stylesheet')[1], 'href=&quot;'), '/rss/pretty-feed.xsl')"/>
    <html lang="zh-CN">
      <head>
        <meta charset="UTF-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title><xsl:value-of select="$title"/> · 订阅</title>
        <style>
          @font-face {
            font-family: Archivo;
            src: url('/fonts/fieldbook/archivo-latin.woff2') format('woff2');
            font-weight: 100 900;
            font-display: swap;
          }
          :root {
            color-scheme: light;
            --rim: #e7e9e4;
            --paper: #faf8f3;
            --ink: #1e2421;
            --muted: #55605b;
            --cobalt: #2b5c9e;
            --terracotta: #c96442;
            --line: #d5d9d1;
            --grid: rgba(43, 92, 158, .045);
            --tint: #f3f7fc;
            --blue-line: #b9cbe1;
            --ring: #d6dad4;
            --ring-edge: #838b82;
            --ring-shine: #f7f8f5;
            --mono: ui-monospace, SFMono-Regular, Consolas, monospace;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              color-scheme: dark;
              --rim: #121513;
              --paper: #1b1f1c;
              --ink: #edf0ec;
              --muted: #aeb8b1;
              --cobalt: #78a9ff;
              --terracotta: #e07b58;
              --line: #343d37;
              --grid: rgba(120, 169, 255, .05);
              --tint: #1d2837;
              --blue-line: #3b526f;
              --ring: #5e6660;
              --ring-edge: #8e968f;
              --ring-shine: #9da69f;
            }
          }
          *, *::before, *::after { box-sizing: border-box; }
          body {
            margin: 0;
            padding: clamp(10px, 2.4vw, 32px);
            color: var(--ink);
            background: var(--rim);
            font: 1rem/1.65 Archivo, system-ui, sans-serif;
            overflow-wrap: anywhere;
          }
          a { color: var(--cobalt); text-underline-offset: .22em; }
          :focus-visible { outline: 2px solid var(--cobalt); outline-offset: 3px; }
          ::selection { color: var(--paper); background: var(--cobalt); }
          .sheet {
            position: relative;
            max-width: 960px;
            margin-inline: auto;
            padding: clamp(20px, 4vw, 48px) clamp(18px, 5vw, 64px);
            border: 1px solid var(--line);
            border-radius: 5px;
            background-color: var(--paper);
            background-image: linear-gradient(var(--grid) 1px, transparent 1px),
              linear-gradient(90deg, var(--grid) 1px, transparent 1px);
            background-size: 24px 24px;
          }
          .binding { display: none; }
          @media (min-width: 768px) {
            .sheet { padding-left: clamp(68px, 9vw, 96px); }
            .binding {
              position: absolute;
              inset: 0 auto 0 0;
              display: flex;
              width: 48px;
              flex-direction: column;
              gap: 92px;
              padding-top: 86px;
              border-right: 1px solid var(--line);
              pointer-events: none;
            }
            .binding span {
              position: relative;
              left: -9px;
              width: 40px;
              height: 11px;
              border: 1px solid var(--ring-edge);
              border-radius: 50%;
              background: var(--ring);
              box-shadow: inset 0 2px var(--ring-shine);
            }
          }
          .home { font-size: .875rem; }
          .title-row {
            display: flex;
            flex-wrap: wrap;
            align-items: baseline;
            justify-content: space-between;
            gap: .6rem 1.2rem;
            margin-top: clamp(18px, 3vw, 30px);
          }
          h1, h2, h3, p { margin: 0; }
          h1 { font-size: clamp(2rem, 5.2vw, 3.4rem); line-height: 1.12; letter-spacing: -.03em; }
          h2 { font-size: 1.25rem; line-height: 1.35; }
          .description { margin-top: .5rem; color: var(--muted); }
          .count, time, .feed-url { font-family: var(--mono); font-variant-numeric: tabular-nums; }
          .count {
            padding: 3px 8px;
            border: 1px solid var(--blue-line);
            border-radius: 2px;
            background: var(--tint);
            color: var(--cobalt);
            font-size: .75rem;
            white-space: nowrap;
          }
          .formats {
            display: flex;
            flex-wrap: wrap;
            gap: 3px;
            margin-top: 1.35rem;
            border-bottom: 1px solid var(--line);
          }
          .formats a {
            margin-bottom: -1px;
            padding: 7px clamp(9px, 2vw, 15px);
            border: 1px solid transparent;
            border-top-width: 2px;
            border-radius: 7px 9px 0 0;
            font-size: .875rem;
          }
          .formats a[aria-current] {
            border-color: var(--terracotta) var(--line) var(--paper);
            background: var(--paper);
            color: var(--ink);
            text-decoration: none;
          }
          .subscribe {
            margin: clamp(18px, 3vw, 28px) 0 clamp(28px, 5vw, 46px);
            padding: clamp(14px, 3vw, 24px);
            border: 1px solid var(--blue-line);
            border-radius: 3px;
            background: var(--tint);
          }
          .subscribe p { max-width: 68ch; margin-top: .45rem; color: var(--muted); }
          .copy-row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 1rem; }
          .feed-url, button {
            min-height: 44px;
            padding: 7px 12px;
            border: 1px solid var(--blue-line);
            border-radius: 3px;
            background: var(--paper);
            color: var(--cobalt);
          }
          .feed-url {
            flex: 1 1 18rem;
            align-content: center;
            min-width: 0;
            font-size: .875rem;
            user-select: all;
          }
          button { cursor: pointer; font: inherit; font-size: .875rem; font-weight: 600; }
          button:hover { border-color: var(--cobalt); }
          .copy-status:not(:empty) { margin-top: .5rem; font-size: .875rem; }
          .entries { margin: .65rem 0 0; padding: 0; list-style: none; border-top: 1px solid var(--line); }
          .entries li {
            display: grid;
            grid-template-columns: 8rem minmax(0, 1fr);
            gap: 2px 1rem;
            padding: 14px 0;
            border-bottom: 1px solid var(--line);
          }
          time { padding-top: .15rem; color: var(--muted); font-size: .82rem; }
          .entry-text { grid-column: 2; min-width: 0; }
          .entry-text h3 { font-size: 1.08rem; line-height: 1.4; }
          .entry-text p { max-width: 68ch; margin-top: .3rem; color: var(--muted); }
          .empty { margin-top: .65rem; color: var(--muted); }
          @media (max-width: 540px) {
            .entries li { grid-template-columns: minmax(0, 1fr); }
            .entry-text { grid-column: 1; }
            .copy-row button { width: 100%; }
          }
        </style>
      </head>
      <body>
        <main class="sheet">
          <div class="binding" aria-hidden="true"><span/><span/><span/></div>
          <header>
            <a class="home" href="{$prefix}/">← 返回首页</a>
            <div class="title-row">
              <h1><xsl:value-of select="$title"/></h1>
              <span class="count">LOG · <xsl:value-of select="count($entries)"/></span>
            </div>
            <xsl:if test="normalize-space($description)">
              <p class="description"><xsl:value-of select="$description"/></p>
            </xsl:if>
            <nav class="formats" aria-label="订阅格式">
              <a href="{$prefix}/rss/feed.xml">
                <xsl:if test="self::channel"><xsl:attribute name="aria-current">page</xsl:attribute></xsl:if>
                <xsl:text>RSS</xsl:text>
              </a>
              <a href="{$prefix}/rss/atom.xml">
                <xsl:if test="self::atom:feed"><xsl:attribute name="aria-current">page</xsl:attribute></xsl:if>
                <xsl:text>Atom</xsl:text>
              </a>
              <a href="{$prefix}/rss/feed.json">JSON Feed</a>
            </nav>
          </header>
          <section class="subscribe" aria-labelledby="subscribe-heading">
            <h2 id="subscribe-heading">订阅更新</h2>
            <p>这是一份标准 <xsl:choose><xsl:when test="self::channel">RSS</xsl:when><xsl:otherwise>Atom</xsl:otherwise></xsl:choose> 订阅源，复制下方地址添加到 Follow、Reeder、NetNewsWire、Feedly 等阅读器即可自动追踪更新。</p>
            <div class="copy-row">
              <code id="feed-url" class="feed-url" tabindex="0" aria-label="订阅地址"><xsl:value-of select="$home"/></code>
              <button id="copy-url" type="button" hidden="hidden">复制订阅地址</button>
            </div>
            <div id="copy-status" class="copy-status" role="status"></div>
          </section>
          <section aria-labelledby="archive-heading">
            <h2 id="archive-heading">文章归档</h2>
            <xsl:choose>
              <xsl:when test="$entries">
                <ul class="entries" role="list"><xsl:apply-templates select="$entries"/></ul>
              </xsl:when>
              <xsl:otherwise><p class="empty">暂无文章。</p></xsl:otherwise>
            </xsl:choose>
          </section>
        </main>
        <script><![CDATA[
          const feedUrl = document.getElementById('feed-url');
          const copyButton = document.getElementById('copy-url');
          const copyStatus = document.getElementById('copy-status');
          feedUrl.textContent = window.location.href;
          copyButton.hidden = false;

          copyButton.addEventListener('click', async () => {
            try {
              await navigator.clipboard.writeText(feedUrl.textContent);
              copyStatus.textContent = '已复制订阅地址。';
            } catch {
              feedUrl.focus();
              const range = document.createRange();
              range.selectNodeContents(feedUrl);
              const selection = window.getSelection();
              selection.removeAllRanges();
              selection.addRange(range);
              copyStatus.textContent = '地址已选中，请手动复制。';
            }
          });

          document.querySelectorAll('time[data-published]').forEach(time => {
            const date = new Date(time.dataset.published);
            if (Number.isNaN(date.getTime())) return;
            time.dateTime = time.textContent = date.toISOString().slice(0, 10);
          });
        ]]></script>
      </body>
    </html>
  </xsl:template>

  <xsl:template match="item | atom:entry">
    <xsl:variable name="url" select="link | atom:link[not(@rel) or @rel='alternate'][1]/@href"/>
    <xsl:variable name="summary" select="description | atom:summary"/>
    <xsl:variable name="date" select="pubDate | atom:published | atom:updated[not(../atom:published)]"/>
    <li>
      <xsl:if test="normalize-space($date)">
        <time data-published="{$date}">
          <xsl:choose>
            <xsl:when test="self::atom:entry"><xsl:value-of select="substring($date, 1, 10)"/></xsl:when>
            <xsl:otherwise><xsl:value-of select="$date"/></xsl:otherwise>
          </xsl:choose>
        </time>
      </xsl:if>
      <div class="entry-text">
        <h3><a href="{$url}"><xsl:value-of select="title | atom:title"/></a></h3>
        <xsl:if test="normalize-space($summary)">
          <p><xsl:value-of select="$summary"/></p>
        </xsl:if>
      </div>
    </li>
  </xsl:template>
</xsl:stylesheet>
