import React, { lazy, Suspense } from 'react';
import { Flex, Typography } from 'antd';

import { MainContentHeader, Meta, SearchBox, SwitchSortType } from '@components/common';
import PostCardList from '@components/post-card/PostCardList';

import { SwitchType } from '@types';
import { getURLParameter } from '@utils/CommonUtil';
import { HomeLatestNews } from '@components/home';
import MomentsGallery from '@components/home/MomentsGallery';
import { PCOnly } from '@components/common/Responsive';

const SpecialThanks = lazy(() => import('@components/common/special-thanks/SpecialThanks'));

const { Text, Link } = Typography;

const SWITCH_TYPES = [
    { name: '推荐', href: '/home', default: true },
    { name: '最新', href: '/home?sort=latest', default: false },
] as const satisfies readonly SwitchType[];

interface SortKeywordShowPinned {
    sort: string;
    keyword: string;
    showPinned: boolean;
}

const getSortAndKeywordAndShowPinned = (): SortKeywordShowPinned => {
    let sort = getURLParameter('sort') || 'recommended';
    const keyword = getURLParameter('keyword') || '';
    let showPinned = false;
    if (keyword && keyword.length > 0) {
        sort = 'latest';
    }
    if ('recommended' === sort) {
        showPinned = true;
    }

    return { sort, keyword: keyword || '', showPinned };
};

const HomePage: React.FC = () => {
    const { sort, keyword, showPinned } = getSortAndKeywordAndShowPinned();

    const handleBannerClick = () => {
        window.location.href = '/annual-report/guide';
    };

    return (
        <>
            <Meta />
            <Flex vertical gap={16}>
                <MainContentHeader content='博友圈是博客人的专属朋友圈！我们深信每个博客背后都是一个独特的灵魂，让我们跨越山海彼此相连，一起用文字打败时间！' />

                <div
                    onClick={handleBannerClick}
                    style={{
                        width: '100%',
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, rgb(231, 23, 23), rgb(200, 155, 60))',
                        padding: '18px 24px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        boxShadow: '0 4px 16px rgba(26, 71, 90, 0.25)',
                        cursor: 'pointer',
                        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                        textAlign: 'center',
                        fontSize: '20px',
                        fontWeight: 700,
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = 'scale(1.01)';
                        (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 20px rgba(26, 71, 90, 0.35)';
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                        (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(26, 71, 90, 0.25)';
                    }}
                >
                    扫码获取您的 2026 年度报告
                </div>

                <HomeLatestNews />
                <PCOnly>
                    <MomentsGallery />
                </PCOnly>
                <SearchBox placeholder="搜索文章 ↵" gotoPage="/home" sortType="latest" />
                <SwitchSortType types={SWITCH_TYPES} />
                <PostCardList sort={sort} keyword={keyword} showPinned={showPinned} />
            </Flex>
            <Suspense>
                <SpecialThanks isHome={true} />
            </Suspense>
            <div style={{ marginTop: 20, textAlign: 'center' }}>
                <Text type="secondary">
                    特别声明：包含政治、色情、赌博、暴力以及全 AI 生成内容的博客，一经发现，将被永久移出收录名单！举报违规博客，请「
                    <Link href="mailto:support@boyouquan.com">
                        联系站长
                    </Link>
                    」！
                </Text>
            </div>
        </>
    );
};

export default HomePage;