import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import PrimaryButton from '../../components/PrimaryButton';
import { spacing, colors } from '../../utils/theme';
import ProgressBar from '../../components/ProgressBar';
import { useAppDispatch } from '../../store/hooks';
import { setPersonal } from '../../store/features/profileSlice';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../navigation/AppNavigator';

// ---------- Schema ----------
const schema = z.object({
  name: z.string().min(2, 'Please enter at least 2 characters.'),
  age: z.number().int().min(13, 'You must be at least 13.').max(80, 'Please enter a valid age.'),
  gender: z.enum(['male', 'female', 'other']),
  weightKg: z.number().min(25, 'Weight seems too low.').max(300, 'Weight seems too high.'),
  heightCm: z.number().min(120, 'Height seems too low.').max(230, 'Height seems too high.'),
});

type FormData = z.infer<typeof schema>;
type Props = NativeStackScreenProps<RootStackParamList, 'PersonalInfo'>;

const toNumberOrUndef = (t: string) => {
  const n = Number(t);
  return Number.isFinite(n) ? n : (undefined as unknown as number);
};

export default function PersonalInfoScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const [hasRestored, setHasRestored] = useState(false);

  const ageRef = useRef<TextInput>(null);
  const weightRef = useRef<TextInput>(null);
  const heightRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isSubmitting, dirtyFields },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      name: '',
      age: undefined as unknown as number,
      gender: undefined as unknown as 'male' | 'female' | 'other',
      weightKg: undefined as unknown as number,
      heightCm: undefined as unknown as number,
    },
  });

  // ---------- Progress (mirror schema rules) ----------
  const values = watch();

  const validName = values.name?.trim().length >= 2;
  const validAge = Number.isFinite(values.age) && values.age! >= 13 && values.age! <= 80;
  const validGender = !!values.gender;
  const validWeight = Number.isFinite(values.weightKg) && values.weightKg! >= 25 && values.weightKg! <= 300;
  const validHeight = Number.isFinite(values.heightCm) && values.heightCm! >= 120 && values.heightCm! <= 230;

  const completedCount =
    (validName ? 1 : 0) +
    (validAge ? 1 : 0) +
    (validGender ? 1 : 0) +
    (validWeight ? 1 : 0) +
    (validHeight ? 1 : 0);

  const progress = completedCount / 5;

  // ---------- Autosave draft ----------
  useEffect(() => {
    const id = setTimeout(async () => {
      try {
        await AsyncStorage.setItem('personalDraft', JSON.stringify(values));
      } catch {}
    }, 300);
    return () => clearTimeout(id);
  }, [values]);

  useEffect(() => {
    (async () => {
      const saved = await AsyncStorage.getItem('personalDraft');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          reset({ ...parsed });
          setHasRestored(true);
        } catch {}
      }
    })();
  }, [reset]);

  const onSubmit: SubmitHandler<FormData> = async (data) => {
    dispatch(setPersonal(data));
    await AsyncStorage.removeItem('personalDraft');
    navigation.navigate('Goal');
  };

  const Err = ({ msg }: { msg?: string }) =>
    !!msg ? (
      <Text accessibilityLiveRegion="polite" style={{ color: '#fca5a5', marginTop: 4 }}>
        {msg}
      </Text>
    ) : null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
          <View style={{ flex: 1 }}>
            <ScrollView
              contentContainerStyle={{
                padding: spacing(2),
                paddingBottom: spacing(4),
                gap: spacing(1.25),
              }}
              keyboardShouldPersistTaps="handled"
            >
              {/* Top progress */}
              <View style={{ marginBottom: spacing(1) }}>
                <Text style={{ color: colors.subtext, marginBottom: 6 }}>
                  Step 1 of 3 • About you
                </Text>
                <ProgressBar progress={progress} />
              </View>

              <Text style={{ color: colors.text, fontSize: 22, fontWeight: '800' }}>
                Tell us about you
              </Text>

              {/* Name */}
              <Text style={{ color: colors.text, fontWeight: '600' }}>Name</Text>
              <Controller
                control={control}
                name="name"
                render={({ field: { onChange, value, ref } }) => (
                  <TextInput
                    ref={ref}
                    placeholder="e.g., Aditya Singh"
                    placeholderTextColor={colors.subtext}
                    value={value}
                    onChangeText={onChange}
                    returnKeyType="next"
                    onSubmitEditing={() => ageRef.current?.focus()}
                    style={{
                      backgroundColor: colors.card,
                      color: colors.text,
                      padding: spacing(1.5),
                      borderRadius: 12,
                    }}
                  />
                )}
              />
              <Err msg={errors.name?.message} />

              {/* Age */}
              <Text style={{ color: colors.text, fontWeight: '600' }}>Age</Text>
              <Controller
                control={control}
                name="age"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    ref={ageRef}
                    placeholder="e.g., 21"
                    placeholderTextColor={colors.subtext}
                    keyboardType="number-pad"
                    value={Number.isFinite(value) ? String(value) : ''}
                    onChangeText={(t) => onChange(toNumberOrUndef(t))}
                    returnKeyType="next"
                    onSubmitEditing={() => weightRef.current?.focus()}
                    style={{
                      backgroundColor: colors.card,
                      color: colors.text,
                      padding: spacing(1.5),
                      borderRadius: 12,
                    }}
                  />
                )}
              />
              <Err msg={errors.age?.message} />

              {/* Gender */}
              <Text style={{ color: colors.text, fontWeight: '600' }}>Gender</Text>
              <Controller
                control={control}
                name="gender"
                render={({ field: { onChange, value } }) => (
                  <View
                    style={{
                      backgroundColor: colors.card,
                      borderRadius: 12,
                      paddingHorizontal: spacing(1),
                    }}
                  >
                    <Picker
                      selectedValue={value ?? ''}
                      onValueChange={onChange}
                      style={{ color: colors.text }}
                      dropdownIconColor={colors.text}
                    >
                      <Picker.Item label="Select gender" value="" />
                      <Picker.Item label="Male" value="male" />
                      <Picker.Item label="Female" value="female" />
                      <Picker.Item label="Other" value="other" />
                    </Picker>
                  </View>
                )}
              />
              <Err msg={errors.gender?.message} />

              {/* Weight */}
              <Text style={{ color: colors.text, fontWeight: '600' }}>Weight (kg)</Text>
              <Controller
                control={control}
                name="weightKg"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    ref={weightRef}
                    placeholder="e.g., 68"
                    placeholderTextColor={colors.subtext}
                    keyboardType="decimal-pad"
                    value={Number.isFinite(value) ? String(value) : ''}
                    onChangeText={(t) => onChange(toNumberOrUndef(t))}
                    returnKeyType="next"
                    onSubmitEditing={() => heightRef.current?.focus()}
                    style={{
                      backgroundColor: colors.card,
                      color: colors.text,
                      padding: spacing(1.5),
                      borderRadius: 12,
                    }}
                  />
                )}
              />
              <Err msg={errors.weightKg?.message} />

              {/* Height */}
              <Text style={{ color: colors.text, fontWeight: '600' }}>Height (cm)</Text>
              <Controller
                control={control}
                name="heightCm"
                render={({ field: { onChange, value } }) => (
                  <TextInput
                    ref={heightRef}
                    placeholder="e.g., 172"
                    placeholderTextColor={colors.subtext}
                    keyboardType="decimal-pad"
                    value={Number.isFinite(value) ? String(value) : ''}
                    onChangeText={(t) => onChange(toNumberOrUndef(t))}
                    returnKeyType="done"
                    style={{
                      backgroundColor: colors.card,
                      color: colors.text,
                      padding: spacing(1.5),
                      borderRadius: 12,
                    }}
                  />
                )}
              />
              <Err msg={errors.heightCm?.message} />
            </ScrollView>

            {/* ---------- Sticky Footer ---------- */}
            <View style={{ padding: spacing(2), borderTopWidth: 1, borderTopColor: '#222' }}>
              <PrimaryButton
                title={isSubmitting ? 'Saving…' : 'Next'}
                onPress={handleSubmit(onSubmit)}
                disabled={!isValid || isSubmitting}
              />
              <Text
                style={{
                  color: colors.subtext,
                  fontSize: 12,
                  textAlign: 'center',
                  marginTop: 8,
                }}
              >
                Your info is autosaved locally. You can edit this later.
              </Text>
            </View>
          </View>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
