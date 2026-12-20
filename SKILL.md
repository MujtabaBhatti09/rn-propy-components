---
name: rn-propy-components
description: 70+ themed React Native components built on rn-propy-wind - forms (Button, Input, Select, OtpInput, PhoneInput, DatePicker, DynamicForm), layout (Screen, Header, Tabs, BottomTabBar, Grid), overlays (Modal, Dialog, BottomSheet, Toast, LightBox), cards and media. Use when a React Native project depends on rn-propy-components or needs standard app screens quickly.
---

# rn-propy-components: agent guide

Full per-component docs: `node_modules/rn-propy-components/docs/<Component>.md`.

## Setup

```tsx
<PropyThemeProvider theme={{ primary: '#0E9F6E', primaryLight: '#DEF7EC', fontFamily: 'Inter', boldFontFamily: 'Inter-Bold', radius: 14 }}>
  <ToastProvider><App /></ToastProvider>
</PropyThemeProvider>
```

Theme keys: `primary`, `primaryLight`, `danger`, `success`, `warning`, `text`, `muted`, `placeholder`, `surface`, `inputBg`, `border`, `errorBg`, `fontFamily`, `boldFontFamily`, `radius`.

Optional peers: `react-native-safe-area-context` (insets) and `react-native-linear-gradient` (gradients).

## Rules

- Inputs are **controlled**: `value` + `onChangeText` / `onChange`.
- **Button `variant`** is `primary`, `primaryLight`, `secondary`, `outline`, `outlineDark`, `danger`, `gray` or `ghost`. **`size`** is `sm`, `md` or `lg`. Use `leftIcon`/`rightIcon` for icons, plus `loading` and `fullWidth`.
- **Badge `variant`** is `primary`, `secondary`, `success`, `warning`, `danger`, `info` or `neutral`. Custom variants are registered by name in `PropyThemeProvider theme={{ badgeVariants: { vip: { bg: 'violet.600', fg: 'white' } } }}` and used as `variant="vip"`. **`StatusChip status="Approved"`** maps common words to colours automatically.
- **Toast:** `toast.success('Saved')` or `useToast()`. Types are `success`, `error`, `info` and `warning`.
- **`Screen`** handles safe area, keyboard, scrolling, pull-to-refresh (`refreshing` / `onRefresh`) and `stickyBottom`. Don't nest another ScrollView inside it.
- Colour props accept rn-propy-wind tokens (`color="blue.600"`). Spacing tokens are strings (`gap="3"`).
- Dates are ISO strings (`'2025-01-31'`). Use `toISODate` and `fromISODate` to convert.

## Common snippets

```tsx
<Screen header={<Header title="Profile" onBack={nav.goBack} />} keyboard stickyBottom={<Button title="Save" fullWidth onPress={save} />}>
  <Input label="Email" value={email} onChangeText={setEmail} error={err} />
  <Input label="Password" password value={pw} onChangeText={setPw} />
  <Select label="City" options={[{ label: 'Lahore', value: 'lhe' }]} value={city} onChange={setCity} searchable />
  <DatePicker label="DOB" value={dob} onChange={setDob} maxDate="2010-01-01" />
  <OtpInput length={6} onComplete={verify} />
</Screen>
<ConfirmDialog visible={ask} title="Delete account?" destructive onConfirm={del} onClose={() => setAsk(false)} />
<BottomSheet ref={sheet} minHeight={160} maxHeight={520} backdrop>…</BottomSheet>   // sheet.current.expand()
<BottomTabBar items={[{ key: 'home', label: 'Home', icon: (a, c) => <Icon icon="Home" color={c} /> }]} activeKey={route} onPress={navigate} />
<Can permission="orders.delete"><Button title="Delete" variant="danger" /></Can>
```

Related: `rn-propy-wind` (styling), `rn-propy-motion` (animation), `rn-propy-icons` (icons).
