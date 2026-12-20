# ImagePickerField

`import { ImagePickerField } from 'rn-propy-components';`

Thumbnail grid with add tile, remove buttons and a full-screen preview. Picker-agnostic.

## Usage

```tsx
<ImagePickerField value={files} onChange={setFiles} max={5} onPick={async n => (await launchImageLibrary({selectionLimit:n})).assets} />
```

## Props

| Prop | Type | Required | Default | Description |
|---|---|---|---|---|
| `value` | `PickedFile[]` | yes |  |  |
| `onChange` | `(files: PickedFile[]) => void` | yes |  |  |
| `onPick` | `(remaining: number) => Promise<PickedFile[] \| null \| undefined>` | yes |  | plug in any picker (react-native-image-picker, document-picker, camera…) and return the files |
| `max` | `number` |  | `5` |  |
| `maxSize` | `number` |  |  | bytes |
| `onReject` | `(reason: 'max' \| 'size', file?: PickedFile) => void` |  |  |  |
| `label` | `string` |  |  |  |
| `required` | `boolean` |  |  |  |
| `error` | `string` |  |  |  |
| `columns` | `number` |  | `3` |  |
| `addLabel` | `string` |  | `'Add'` |  |

Source: [`src/ImagePickerField.tsx`](../src/ImagePickerField.tsx)

Colours come from `PropyThemeProvider` (see [README](../README.md#theming)).
