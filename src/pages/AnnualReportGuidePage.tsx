import { Flex, Typography } from 'antd';
import { Meta } from '@components/common';
import { MetaFields } from '@types';

const meta: MetaFields = {
    title: '扫码获取您的 2026 年度报告 - 博友圈 · 博客人的朋友圈！',
    keywords: '年度报告',
    description: '2026 年度报告。'
}

/** 操作说明文案，替换为你提供的那段文字；若为整段描述，可直接删掉步骤列表改用一个 <Text> */
const GUIDE_STEPS = [
    '打开博友圈首页；',
    '进入博客广场页面；',
    '输入域名搜索您的博客；',
    '进入博客详情页后拉至底部；',
    '打开手机微信，扫描左下角二维码。',
];

const { Text, Link, Title } = Typography;

export default function AnnualReportGuidePage() {
    return (
        <>
            <Meta meta={meta} />
            <Flex
                vertical
                align="center"
                gap={24}
                style={{
                    maxWidth: 720,
                    margin: '0 auto',
                    padding: '32px 16px',
                }}
            >
                <Title level={3} style={{ margin: 0, color: '#1a475a' }}>
                    2026 年度报告获取指引
                </Title>

                {/* GIF 操作演示 */}
                <div
                    style={{
                        width: '100%',
                        borderRadius: 12,
                        overflow: 'hidden',
                        background: '#f7f3ea',
                        display: 'flex',
                        justifyContent: 'center',
                        boxShadow: '0 4px 16px rgba(26, 71, 90, 0.15)',
                    }}
                >
                    <img
                        src="/assets/images/sites/snnual_reports/guide/guide.gif"
                        alt="年度报告获取操作演示"
                        style={{ width: '100%', maxWidth: 480, display: 'block' }}
                    />
                </div>

                {/* 文字说明 */}
                <Flex vertical gap={12} style={{ width: '100%' }}>
                    <Text strong style={{ fontSize: 16, color: '#1a475a' }}>
                        操作步骤
                    </Text>
                    {GUIDE_STEPS.map((step, index) => (
                        <Flex key={index} gap={10} align="flex-start">
                            <Text
                                style={{
                                    flexShrink: 0,
                                    width: 22,
                                    height: 22,
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, #1a475a, #c89b3c)',
                                    color: '#fff',
                                    textAlign: 'center',
                                    lineHeight: '22px',
                                    fontSize: 13,
                                }}
                            >
                                {index + 1}
                            </Text>
                            <Text style={{ flex: 1, lineHeight: 1.8 }}>{step}</Text>
                        </Flex>
                    ))}
                </Flex>

                <Link href="/home" style={{ marginTop: 8 }}>
                    返回首页
                </Link>
            </Flex>
        </>
    );
}
