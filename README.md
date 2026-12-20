# rn-propy-components

Per-component docs: [`docs/`](docs/README.md).

Pre-made components built **only** on `rn-propy-wind` + React Native core (no Reanimated, no gesture-handler, no icon or picker libs).
Optional: `react-native-safe-area-context` (insets), `react-native-linear-gradient` (`<Card gradient>`).

## Theming
Every colour comes from one theme. Wrap your app once:
```tsx
<PropyThemeProvider theme={{ primary: '#0E9F6E', primaryLight: '#DEF7EC', fontFamily: 'Inter', boldFontFamily: 'Inter-Bold', radius: 14 }}>
  <ToastProvider><PermissionProvider can={p => perms.includes(p)}><App/></PermissionProvider></ToastProvider>
</PropyThemeProvider>
```
Keys: `primary primaryLight danger success warning text muted placeholder surface inputBg border errorBg fontFamily boldFontFamily radius badgeVariants`.

### Badge variants
Built in: `primary secondary success warning danger info neutral`. Add your own by name and use them anywhere below the provider:
```tsx
const BADGE_VARIANTS = {
  vip: { bg: 'violet.600', fg: 'white' },
  draft: { bg: 'white', fg: 'slate.700', border: 'slate.300' },
};

<PropyThemeProvider theme={{ badgeVariants: BADGE_VARIANTS }}>…</PropyThemeProvider>

<Badge text="VIP" variant="vip" />   <StatusChip status="Draft" map={{ draft: 'draft' }} />
```
Colours take wind tokens or any colour string. Registering a built-in name (`success`) restyles it.

> rn-propy-wind note: numeric `w/h/size` are spacing **tokens** (`w="20"` = 80px). Use `"20px"` for raw pixels.

---

## Forms
```tsx
<Button title="Login" onPress={…} variant="primary|primaryLight|secondary|outline|outlineDark|danger|gray|ghost" size="sm|md|lg" loading leftIcon={<Icon …/>} fullWidth />
<Label label="Email" required hint="optional" />
<Input label="Email" value={v} onChangeText={setV} left={<Icon icon={Mail}/>} error={err} />
<Input label="Password" password value={p} onChangeText={setP} renderPasswordToggle={vis => <Icon icon={vis ? EyeOff : Eye}/>} />
<TextArea label="Notes" value={n} onChangeText={setN} maxLength={500} />
<SearchInput value={q} onChangeText={setQ} icon={<Icon icon={Search} color="#fff"/>} />
<Select label="City" options={[{label:'Lahore',value:'lhe'}]} value={city} onChange={setCity} searchable />
<OptionSelect type="radio" options={[{value:'a',title:'Plan A',description:'…'}]} value={plan} onChange={setPlan} />
<OptionSelect type="checkbox" options={opts} value={list} onChange={setList} />
<Radio label="Male" value="m" selected={g==='m'} onChange={setG} />   <RadioGroup options={…} value={g} onChange={setG} />
<Checkbox label="Remember me" checked={c} onChange={setC} />
<OtpInput length={6} onComplete={verify} error={err} />
<PhoneInput value={{countryCode:'+92',number:''}} onChange={setPhone} />
<DatePicker label="DOB" value={iso} onChange={setIso} maxDate="2010-01-01" />
<DateRangePicker label="Leave" value={{start,end}} onChange={setRange} maxDays={30} />
<Calendar selected={iso} onDayPress={setIso} />                       // inline
<FileUploadCard title="CNIC" suffix="Front" file={file} onPress={pick} note="JPG/PNG" />
<ImagePickerField value={files} onChange={setFiles} max={5} onPick={async n => (await launchImageLibrary({selectionLimit:n})).assets} />
<DynamicForm fields={[{heading:'Personal'},{key:'name',title:'Name',required:true},{key:'age',type:'number',inline:true},{key:'city',type:'select',options,inline:true}]}
             values={form} onChange={(k,v)=>setForm(f=>({...f,[k]:v}))} errors={errors} />
<RatingInput value={r} onChange={setR} />                            <StarRating rating={4.3} />
```

## Layout & navigation
```tsx
<Screen header={<Header title="Profile" onBack={nav.goBack}/>} keyboard stickyBottom={<Button title="Save"/>} refreshing={r} onRefresh={reload}>…</Screen>
<Header title="Orders" subtitle="12 active" onBack={…} right={<Icon icon={Bell}/>} centerTitle />
<HeroHeader title="Welcome" subtitle="Sign in to continue" image={require('./hero.png')}>{form}</HeroHeader>
<KeyboardView dismissOnTap offset={headerH}>…</KeyboardView>
<Tabs tabs={[{id:'a',label:'All',badge:3}]} activeTab={tab} onChangeTab={setTab} variant="underline|pill" />
<FilterTabs tabs={['All','Open']} activeTab={t} onTabChange={setT} />   <SectionTabs … />
<BottomTabBar items={[{key:'home',label:'Home',icon:(a,c)=><Icon icon={Home} color={c}/>}]} activeKey={route} onPress={navigate} floating centerAction={{icon:<Icon icon={Scan}/>,onPress:scan}} />
<Grid data={items} columns={3} renderItem={i => <Tile …/>} />
<Can permission="orders.delete" fallback={null}><Button title="Delete"/></Can>     // useCan('x')
<Title title="Popular" actionLabel="See all" onActionPress={…} />    <Divider />
```

## Overlays & feedback
```tsx
<Modal visible={v} onClose={close} position="center|bottom">…</Modal>
<Dialog visible title="Saved" description={['Line 1','Line 2']} actions={[{label:'OK',onPress:close}]} />
<ConfirmDialog visible title="Delete account?" destructive onConfirm={del} onClose={close} />
toast.success('Saved'); toast.error('Failed', 'Network'); useToast().show({ message, action: { label: 'Undo', onPress } })
<BottomSheet ref={sheet} minHeight={160} maxHeight={520} backdrop onClose={…}>…</BottomSheet>   // sheet.current.expand()
<LightBox images={urls} visible={v} initialIndex={i} onClose={close} />
<StatusIsland type={isConnected ? null : 'offline'} />                 // offline|slow|error|success|info|loading
<SyncStatus syncing={s} pending={3} onPress={syncNow} />
<LoadingOverlay visible={busy} message="Applying language…" />
<FloatingBubble actions={[{key:'home',label:'Home',onPress:goHome}]} onPositionChange={save} />
<ProgressBar value={0.4} showPercent />   <ShiftProgress shiftStart="09:00" shiftEnd="17:00" />
<ScrollFade color="#fff" />   <Skeleton width={120} height={14} />   <ErrorState message={msg} onRetry={refetch} />   <NotFound title="No results" />
<Badge text="New" variant="success" />   <StatusChip status="Approved" />
```

## Media & cards
```tsx
<Carousel data={banners} height={180} autoPlay pagination="dots|bars" renderItem={b => <SmartImage source={b.url} style={{flex:1,borderRadius:16}}/>} itemWidth={300} gap="12" />
<HorizontalSection title="Animals" actionLabel="See all" data={animals} renderItem={a => <MediaCard width={160} image={a.img} title={a.name}/>} />
<MasonryGrid images={urls} columns={2} onImagePress={(u,i)=>open(i)} />
<CollapsibleHeader header={<Banner/>} minHeight={270}>…</CollapsibleHeader>
<SmartImage source={url} placeholder={{landscape: L, portrait: P, square: S}} fallback={broken} style={{width:'100%',height:200}} />
<ImageBox source={url} overlay="rgba(0,0,0,0.3)" h="200px">…</ImageBox>
<Card onPress={…} variant="elevated|outline|flat" gradient={['#FF8D28','#FFB46B']}>…</Card>
<MediaCard image={img} title="Lion" subtitle="Big cats" layout="vertical|horizontal|cover" meta={<MetaItem icon={<Icon icon={Pin}/>} text="Zone B"/>} />
<TicketCard title="Day pass" code="A1B2" rows={[{label:'Adults',value:'2'}]} total={{label:'Total',value:'Rs 1,000'}} qr={<QR/>} />
<NotificationCard title="…" body="…" time="2m" read={false} />
<StatCard title="Present" value={22} description="this month" tint="#DEF7EC" />
<PersonCard name="Ali Khan" subtitle="Engineer" avatar={url} right={<StatusChip status="Approved"/>} />
<TimelineCard time="10:00" title="Bird show" subtitle="Aviary" active />
<WeatherCard temperature={31} condition="Sunny" stats={[{label:'Humidity',value:'40%'}]} />
<KeyValueRow label="Entry fee" value="Rs 500" dotted />
<SynthWave active={speaking} />
<OvalOverlay detected={face} label="Fit your face" />  <CardFrameOverlay aligned progress={p} />  <FaceBoundingBox bounds={b} detected />
```

---

## Where every original went (duplicates collapsed)
| Original(s) | Now |
|---|---|
| Button ×4 | `Button` |
| input, text-input, input-tag, password-input-tag, text-area, label | `Input` (+`password`, `multiline`), `TextArea`, `Label` |
| SearchInput | `SearchInput` |
| dropdown ×2, employee-dropdown, courier-picker | `Select` |
| OptionSelect, radio ×2, checkbox-tag | `OptionSelect`, `Radio`/`RadioGroup`, `Checkbox` |
| otp-input ×2 | `OtpInput` |
| cell-number-input | `PhoneInput` |
| date-input, date-range-picker | `DatePicker`, `DateRangePicker`, `Calendar` |
| file-upload-card, file-document, ImagePicker | `FileUploadCard`, `ImagePickerField` |
| dynamic-form | `DynamicForm` |
| Header ×3, welcome-header, auth-screen-image-header | `Header`, `HeroHeader` |
| ScreenWrapper, screen ×2, layout ×2, scroll-layout | `Screen` |
| keyboard-view | `KeyboardView` |
| TabView, tabs/filter-tabs ×2, section-tabs ×2 | `Tabs`, `FilterTabs`, `SectionTabs` |
| bottom-bar, AnimatedTabBar, TabBarAnimatedButton | `BottomTabBar` |
| navigationChangeUI, navigation helpers | app-specific — not ported |
| modal, Modal/ModalBody, PortalModal, RegisterConfirmation, confirm-phone/delete-account modals, ForcedLogoutOverlay | `Modal`, `Dialog`, `ConfirmDialog` |
| review-modal | `Dialog` + `RatingInput` |
| Toast (toast/ToastItem/ToastContainer) | `ToastProvider`, `toast`, `useToast` |
| DraggableSheet | `BottomSheet` |
| light-box | `LightBox` |
| DynamicIsland | `StatusIsland` |
| SyncStatus | `SyncStatus` |
| LanguageChangeOverlay, RecognizingStatus, OverlayLive | `LoadingOverlay` |
| assistive-bubble | `FloatingBubble` |
| ShiftProgressBar | `ProgressBar`, `ShiftProgress`, `shiftProgress()` |
| ScrollFade | `ScrollFade` |
| carousel ×2 (reanimated-carousel), carousels | `Carousel`, `HorizontalSection` |
| masonary-grid ×2, grid | `MasonryGrid`, `Grid` |
| collapse-hero-banner ×2 | `CollapsibleHeader` |
| WrappedImage, WrappedImageBackground | `SmartImage`, `ImageBox` |
| CameraFrame, CardFrame, OvalOverlay, CardOverlay, FaceBounding.box | `OvalOverlay`, `CardFrameOverlay`, `FaceBoundingBox` |
| Card ×3, card (gradient modes) | `Card` |
| animal-card, animal-tile, zoo-card, event-card, foodcourt-card, things-to-do, inspection-tile, medication-card | `MediaCard` (+`MetaItem`) |
| ticket-card, ticket-details-card, bar | `TicketCard`, `KeyValueRow` |
| notification-card ×2 | `NotificationCard` |
| AttendanceSummaryCard, sitting-card | `StatCard` |
| EmployeeListCard, EmployeeAttendanceCard, AttendanceHistoryCard | `PersonCard` |
| trip-event-card, trip-detail-card | `TimelineCard` |
| weather, dynamic-weather, skeleton | `WeatherCard`, `Skeleton` |
| synth-wave (+ tts wrappers) | `SynthWave` (plug TTS in yourself) |
| Badge, DistanceBadge, status-chip | `Badge`, `StatusChip` |
| star-rating | `StarRating` |
| HR ×3 | `Divider` |
| Title, NotFound, error-state | `Title`, `NotFound`, `ErrorState` |
| Permission/Can | `Can`, `PermissionProvider`, `useCan` |
| icon-data | `Grid` + `Card` |
| MotionView ×3 | → `rn-propy-motion` |
| Map | → `rn-offline-map` |
| SqlLiteVisualizer | not ported (debug tool tied to your app's SQLite/stores) |
| UpcomingChangesButton | `Button` with `rightIcon` |
