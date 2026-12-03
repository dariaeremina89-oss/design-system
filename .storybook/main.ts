import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  staticDirs: ['../public'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  storySorts: [{ order: ['General', ['Overview', 'Variables', ['Colors', ['Background colors', 'Border colors', 'Color primitives', 'Icon colors', 'Text colors'], 'Shadows', 'Sizes'], 'Typography', 'Icons', 'Layers', 'Custom Branding', 'Custom Branding Brand-safe', 'Changelog'], 'Components', ['Actions', ['Button', 'ButtonFAB', 'ButtonIcon', 'ButtonLink', 'ButtonToggle', 'Link'], 'Inputs', ['CodeInput', 'Input', 'MultipleFileInput', 'PhoneInput', 'PriceInput', 'Search', 'SingleFileInput', 'Textarea'], 'Selection', ['AsyncAutocomplete', 'AsyncMultiselect', 'Autocomplete', 'Checkbox', 'CheckboxGroup', 'Chips', 'ChipsGroup', 'Dropdown', 'ItemRow', 'Menu', 'Multiselect', 'Radio', 'RadioGroup', 'Select', 'Switch', 'SwitchGroup'], 'Navigation', ['Accordion', 'AccordionGroup', 'Breadcrumbs', 'Carousel', 'Pagination', 'Tabs'], 'DateTime', ['Calendar', 'DatePicker', 'RangeCalendar'], 'Overlays', ['BottomSheet', 'Dialog', 'Tooltip'], 'Indicators', ['Badge', 'CircularProgress', 'LinearProgress'], 'Elements', ['Divider', 'FileRow', ['Docs', 'Default', 'Leading Content', 'Additional Content', 'Trailing Actions', 'States', 'Messages', 'Additional Content Disabled', 'Skeleton', 'Menu', 'Reorderable', 'Long File Name With Chips'], 'Highlight', 'Icon', 'InfoBlock', 'Scrollbar', 'Skeleton', 'Snackbar']]] }],
};

export default config;
