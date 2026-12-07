/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  docsSidebar: [
    {
      type: 'doc',
      id: 'README',
      label: 'Overview',
    },
    {
      type: 'category',
      label: 'About KubeAid',
      collapsed: false,
      items: [
        'kubeaid/why-kubeaid',
        'kubeaid/comparison',
        'kubeaid/features-technical-details',
        'kubeaid/helm-umbrella-pattern',
        'kubeaid/prometheus-configuration',
        'kubeaid/gitops-drift-detection',
        'kubeaid/security-design',
        'kubeaid/decisions',
        'kubeaid/decisions/gitops',
      ],
    },
    {
      type: 'category',
      label: 'Hosting Reference',
      items: [
        'hosting/cloud-providers',
        'hosting/bare-metal',
        'hosting/single-host-k8s',
        'hosting/hybrid-setup',
      ],
    },
    {
      type: 'doc',
      id: 'cluster-design',
      label: 'Cluster Design',
    },
    {
      type: 'doc',
      id: 'monitoring',
      label: 'Monitoring',
    },
    {
      type: 'category',
      label: 'Operations',
      items: [
        'operations/backup-restore',
        'operations/node-reboot',
        'operations/fixing-a-k8s-node-disk',
        'operations/hetzner-bare-metal-k8s-upgrade',
        'operations/update-kubeaid-argocd-apps',
        'operations/argocd-apps-service-window',
        'operations/vpn-cluster-ha-control-plane',
      ],
    },
    {
      type: 'category',
      label: 'Guides',
      items: [
        'guides/harbor-registry',
        'guides/backup-exporter',
        'guides/ci-cd-setup',
        'guides/cilium-host-firewall',
        'guides/ciso-assistant',
        {
          type: 'category',
          label: 'Hetzner',
          items: [
            'guides/hetzner/hetzner-server-buy-guides',
            'guides/hetzner/hetzner-hardware-failures',
            'guides/hetzner/rotate-cloud-credentials',
          ],
        },
        {
          type: 'category',
          label: 'Access Tokens',
          items: [
            {
              type: 'doc',
              id: 'guides/access-token/github',
              label: 'GitHub',
            },
            {
              type: 'doc',
              id: 'guides/access-token/gitlab',
              label: 'GitLab',
            },
          ],
        },
      ],
    },
    {
      type: 'category',
      label: 'Maintainer Docs',
      items: [
        'maintainers/manage-helm-charts',
        'maintainers/release',
      ],
    },
    {
      type: 'doc',
      id: 'troubleshooting',
      label: 'Troubleshooting',
    },
    {
      type: 'doc',
      id: 'faq',
      label: 'FAQ',
    },
  ],

  gettingStartedSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsed: false,
      items: [
        {
          type: 'doc',
          id: 'getting-started/README',
          label: 'Overview',
        },
        'getting-started/prerequisites',
        'getting-started/pre-configuration',
        'getting-started/installation',
        'getting-started/post-configuration',
        'getting-started/basic-operations',
      ],
    },
  ],
};

export default sidebars;
