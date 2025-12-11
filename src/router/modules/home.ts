export default [
    {
        path: '/',
        name: 'main',
        component: () => import('@/views/home/index.vue'),
        children: [
            {
                path: '/home',
                name: 'Home',
                component: () => import('@/views/home/components/home.vue'),
            },
            {
                path: '/solution',
                name: 'solution',
                component: () => import('@/views/home/components/solution.vue'),
            },
            {
                path: '/aboutUs',
                name: 'aboutUs',
                component: () => import('@/views/home/components/aboutUs.vue'),
            },
            {
                path: '/dataAssets',
                name: 'dataAssets',
                component: () => import('@/views/home/components/dataAssets.vue'),
            },
            {
                path: '/digitalTransformation',
                name: 'digitalTransformation',
                component: () => import('@/views/home/components/digitalTransformation.vue'),
            },
            {
                path: '/industrialCloudPlatform',
                name: 'industrialCloudPlatform',
                component: () => import('@/views/home/components/industrialCloudPlatform.vue'),
            },
            {
                path: '/productsCenter',
                name: 'productsCenter',
                component: () => import('@/views/home/components/productsCenter.vue'),
            },
        ],
    },
];

