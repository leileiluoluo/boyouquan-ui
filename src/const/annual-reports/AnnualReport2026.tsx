import { Typography, Space, Image } from 'antd';

const { Title, Paragraph, Text } = Typography;

const META_2026 = {
  title: '2026 年度报告 - 博友圈 · 博客人的朋友圈！',
  keywords: '博友圈, 年度报告, 2026',
  description: '博友圈网站 2026 年度报告。'
};

const REPORT_INFO_2026 = {
  title: '2026 年度报告',
  content: (
    <>
      <Paragraph>
        时光荏苒，岁月如梭，转眼已是岁末时分。回首即将过去的 2026 年，博友圈感恩有您一路相伴！
      </Paragraph>

      {/* 一、博友圈这一年 */}
      <Title level={5} style={{ marginTop: 24, marginBottom: 16 }}>
        一、博友圈这一年
      </Title>

      <Paragraph>
        2026 这一年，博友圈发布了 v3.0 版本，UI 使用 Antd 进行了重写，并推出了微信小程序，获得了博友们的广泛关注和喜爱；
      </Paragraph>
      <Paragraph>
        2026 这一年，博友圈共收录了 <Text strong>310</Text> 个博客，其中 <Text strong>257</Text> 个为自行提交，<Text strong>53</Text> 个为后台收录；
      </Paragraph>
      <Paragraph>
        2026 这一年，博友们共发布了 <Text strong>26157</Text> 篇文章，其中 <Text strong>928</Text> 篇被加入到了首页推荐，<Text strong>87</Text> 篇被置顶过；
      </Paragraph>
      <Paragraph>
        2026 这一年，博友们共发布了 <Text strong>88</Text> 个随拍，收获 <Text strong>60</Text> 个喜欢；
      </Paragraph>
      <Paragraph>
        2026 这一年，共有 <Text strong>101</Text> 个博友发起过「<a href="/planet-shuttle" target="_blank">星球穿梭</a>」，共给大家带去 <Text strong>1594</Text> 个 IP 访问；
      </Paragraph>
      <Paragraph>
        2026 这一年，博友圈共收到 <Text strong>620.72</Text> 元的赞助，在此衷心感谢您的支持与帮助，这些资金已<a href="/sponsor" target="_blank"><Text strong>全数</Text></a>用在了云资源的续费上！
      </Paragraph>
      <Paragraph>
        2026 这一年，博友圈共给大家带去了 <Text strong>608579</Text> 个 IP 访问，这些 IP 来自于全国各地，分布如下（颜色愈深访问愈多）：
      </Paragraph>

      <div style={{ marginBottom: 14, textAlign: 'center' }}>
        <Image
          src="/assets/images/sites/annual_reports/2026/access-map.png"
          alt="访问地图"
          style={{ width: '60%', border: '1px solid #d9d9d9', borderRadius: 4 }}
        />
      </div>

      <Paragraph>访问博友圈最多的三个的省份或直辖市为：</Paragraph>
      <ul style={{ paddingLeft: 20 }}>
        <li>广东</li>
        <li>江苏</li>
        <li>北京</li>
      </ul>

      {/* 二、全站之最 */}
      <Title level={5} style={{ marginTop: 24, marginBottom: 16 }}>
        二、全站之最
      </Title>

      <ul style={{ paddingLeft: 20 }}>
        <li>
          加入博友圈最早的博客为「<a href="https://www.boyouquan.com/blogs/yinji.org" target="_blank">印记</a>」，加入时间为 <Text strong>2023</Text> 年 <Text strong>7</Text> 月；
        </li>
        <li>
          友链指向最多的博客为「<a href="https://www.boyouquan.com/blogs/xyzbz.cn" target="_blank">网友小宋</a>」，共 <Text strong>128</Text> 个博客的友链指向了该博客；
        </li>
        <li>
          域名年龄最长的博客为「<a href="https://www.boyouquan.com/blogs/bkm.net" target="_blank">八九的日记</a>」，域名年龄为 <Text strong>31</Text> 岁。
        </li>
      </ul>

      {/* 三、年度之最 */}
      <Title level={5} style={{ marginTop: 24, marginBottom: 16 }}>
        三、年度之最
      </Title>

      <ul style={{ paddingLeft: 20 }}>
        <li>
          2026 这一年，发布文章最多的博客为「<a href="https://www.boyouquan.com/blogs/www.pai.gg" target="_blank">光阴慢递</a>」，共发布 <Text strong>529</Text> 篇文章；
        </li>
        <li>
          2026 这一年，获得访问最多的博客为「<a href="https://www.boyouquan.com/blogs/onojyun.com" target="_blank">莫比乌斯</a>」，共获得 <Text strong>6256</Text> 个 IP 访问；
        </li>
        <li>
          2026 这一年，文章被置顶最多的博客为「<a href="https://www.boyouquan.com/blogs/www.xiangshitan.com" target="_blank">响石潭</a>」，共有 <Text strong>6</Text> 篇文章被置顶过；
        </li>
        <li>
          2026 这一年，文章被推荐最多的博客为「<a href="https://www.boyouquan.com/blogs/www.xiangshitan.com" target="_blank">响石潭</a>」，共有 <Text strong>51</Text> 篇文章被推荐；
        </li>
        <li>
          2026 这一年，星球穿梭发起最多的博客为「<a href="https://www.boyouquan.com/blogs/www.52txr.cn" target="_blank">陶小桃Blog</a>」，共发起 <Text strong>103</Text> 次星球穿梭；
        </li>
        <li>
          2026 这一年，连接系数被探索最多的目的博客为「<a href="https://www.boyouquan.com/blogs/www.matrix67.com" target="_blank">Matrix67</a>」，共被探索 <Text strong>16</Text> 次。
        </li>
      </ul>

      <Paragraph style={{ marginTop: 16 }}>
        「将一个个散落在各处的孤岛连接成一片广袤无垠的新大陆」是我们不变的初心。博友们，让我们一起携手谱写新的 2027 年！
      </Paragraph>
    </>
  ),
  publishedAt: '2026年12月25日'
};

export { META_2026, REPORT_INFO_2026 };