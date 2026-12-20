# FileUploadCard

`import { FileUploadCard } from 'rn-propy-components';`

## Usage

```tsx
<FileUploadCard title="CNIC" suffix="Front" file={file} onPress={pick} note="JPG/PNG" />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `title` | `string` | yes |  |  |
| `suffix` | `string` |  |  | small text on the right of the title (e.g. "Front") |
| `note` | `string` |  |  |  |
| `file` | `{ uri: string; name?: string; type?: string } \| null` |  |  | picked file; images are previewed |
| `placeholder` | `string` |  | `'Upload\nDocument'` |  |
| `height` | `number` |  | `160` |  |
| `onPress` | `() => void` |  |  |  |

Source: [`src/FileUploadCard.tsx`](../src/FileUploadCard.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
