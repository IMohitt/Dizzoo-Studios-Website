export const privacyPolicy = {
  status: 'Editable policy framework',
  lastUpdated: 'Set the publication date before launch',
  introduction:
    'This page is a structured placeholder for the final Dizzoo Studios privacy policy. It identifies the topics the published policy should address, but it is not a substitute for legal review or an accurate audit of each game and service.',
  sections: [
    {
      id: 'information-collection',
      title: 'Information collection',
      summary:
        'Document the categories of information each Dizzoo Studios game and website form actually collects, the purpose of collection, and whether providing it is optional.',
      prompts: [
        'Information supplied through contact, support, and career forms',
        'Device, diagnostics, and gameplay information collected by individual games',
        'Legal basis or business purpose for each category, where applicable',
      ],
    },
    {
      id: 'advertising',
      title: 'Advertising',
      summary:
        'Explain whether games display advertising, what identifiers may be used, and the controls available to players.',
      prompts: [
        'Games and regions where advertising is enabled',
        'Personalised and non-personalised advertising choices',
        'Links to relevant advertising-provider policies and controls',
      ],
    },
    {
      id: 'google-admob',
      title: 'Google AdMob',
      summary:
        'If a game uses Google AdMob, describe that integration accurately and link to the current Google privacy and advertising documentation.',
      prompts: [
        'Which released games use AdMob',
        'Advertising identifiers and consent-management behaviour',
        'Verified publisher and third-party policy references',
      ],
    },
    {
      id: 'analytics',
      title: 'Analytics',
      summary:
        'List the analytics and crash-reporting tools actually used and explain how their data supports performance, reliability, and game improvement.',
      prompts: [
        'Provider names and current privacy-policy links',
        'Events, diagnostics, and retention settings',
        'Opt-out or consent choices available to players',
      ],
    },
    {
      id: 'childrens-privacy',
      title: 'Children’s privacy',
      summary:
        'State the intended audience and age requirements for each game, along with any child-directed safeguards that apply.',
      prompts: [
        'Applicable minimum ages and regional requirements',
        'Parental contact and deletion request process',
        'Advertising and analytics restrictions for younger players',
      ],
    },
    {
      id: 'third-party-services',
      title: 'Third-party services',
      summary:
        'Identify external SDKs, stores, platforms, and service providers that may process player or website visitor information.',
      prompts: [
        'A current, game-specific service-provider list',
        'Purpose and privacy link for each provider',
        'How providers are reviewed when games are updated',
      ],
    },
    {
      id: 'data-retention',
      title: 'Data retention',
      summary:
        'Define how long each category of information is retained and the criteria used to delete or anonymise it.',
      prompts: [
        'Retention periods for enquiries, support cases, and applications',
        'Game analytics, diagnostics, and legal record requirements',
        'Deletion and anonymisation procedures',
      ],
    },
    {
      id: 'contact',
      title: 'Contact',
      summary:
        'Publish a verified privacy contact method and explain how players can submit access, correction, or deletion requests.',
      prompts: [
        'Verified privacy email or contact form',
        'Information needed to validate a request safely',
        'Expected response process and applicable regional rights',
      ],
    },
    {
      id: 'policy-changes',
      title: 'Policy changes',
      summary:
        'Explain how material changes are dated, published, and—when appropriate—communicated to players.',
      prompts: [
        'Effective date and revision history',
        'How significant changes will be announced',
        'Where archived versions will be available',
      ],
    },
  ],
}
