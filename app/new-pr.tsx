import { View, Text, TextInput, TouchableOpacity, ScrollView, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

export default function NewPRScreen() {
    const router = useRouter();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    return (
        <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
            {/* Header */}
            <StyledView className="px-4 h-14 flex-row items-center justify-between border-b border-primary/10 bg-background-light dark:bg-background-dark z-50">
                <StyledTouchableOpacity onPress={() => router.back()}>
                    <StyledText className="text-primary font-medium text-sm">Cancel</StyledText>
                </StyledTouchableOpacity>
                <StyledText className="text-base font-semibold text-slate-900 dark:text-slate-100">New Pull Request</StyledText>
                <StyledView className="w-10" />
            </StyledView>

            <StyledScrollView className="flex-1 p-4 space-y-6">
                {/* Streak Incentive Banner */}
                <StyledView className="bg-primary/10 border border-primary/20 rounded-xl p-3 flex-row items-center gap-3">
                    <StyledView className="w-10 h-10 rounded-full bg-primary/20 items-center justify-center">
                        <MaterialIcons name="local-fire-department" size={20} color="#13ec13" />
                    </StyledView>
                    <StyledView className="flex-1">
                        <StyledText className="text-xs font-medium text-primary uppercase tracking-wider">Streak Goal</StyledText>
                        <StyledText className="text-sm opacity-90 text-slate-700 dark:text-slate-300">Open this PR to keep your 12-day streak alive!</StyledText>
                    </StyledView>
                </StyledView>

                {/* Repository Selection */}
                <StyledView className="space-y-2">
                    <StyledText className="text-[11px] font-bold uppercase tracking-widest text-primary/70 px-1">Repository</StyledText>
                    <StyledTouchableOpacity className="flex-row items-center justify-between p-4 bg-white dark:bg-primary/5 border border-primary/10 rounded-xl">
                        <StyledView className="flex-row items-center gap-3">
                            <StyledImage
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi97s_8bp2kGW6wUxGgO31FgpN2mPdy0_CE_KBpwwrMLF1fsIfc5WqXWa1hQFk661kxMwyD5oIFxePHfnhDPqbkhvzPyeg_VH_l9M266CT-1Wx3Q6N_--JiBgr_8ZP_La7g7htilldWCdtzoLhpctawNzeSM8iq2z0pPXKo5r8q9YCxFd_wEbyh5yXvRHv4HisjICtft_t7y8hgAiVxGqzLVBalup5NoT3ehtM0Z0ks9vkYiA6Za6pz6w6p8RPX2wUivGHQ_1zzg8" }}
                                className="w-6 h-6 rounded border border-primary/20"
                            />
                            <StyledText className="font-medium text-slate-900 dark:text-slate-100">acme-corp / phoenix-dashboard</StyledText>
                        </StyledView>
                        <MaterialIcons name="unfold-more" size={20} color="rgba(19, 236, 19, 0.5)" />
                    </StyledTouchableOpacity>
                </StyledView>

                {/* Branch Selection */}
                <StyledView className="flex-row items-center gap-2">
                    <StyledView className="flex-1 space-y-2">
                        <StyledText className="text-[11px] font-bold uppercase tracking-widest text-primary/70 px-1">Base</StyledText>
                        <StyledTouchableOpacity className="flex-row items-center justify-between p-3 bg-white dark:bg-primary/5 border border-primary/10 rounded-xl">
                            <StyledText className="text-sm font-mono truncate text-slate-700 dark:text-slate-300">main</StyledText>
                            <MaterialIcons name="expand-more" size={16} color="rgba(19, 236, 19, 0.5)" />
                        </StyledTouchableOpacity>
                    </StyledView>
                    <StyledView className="justify-center pt-6 px-1">
                        <MaterialIcons name="arrow-back" size={20} color="#13ec13" style={{ transform: [{ rotate: '180deg' }] }} />
                    </StyledView>
                    <StyledView className="flex-1 space-y-2">
                        <StyledText className="text-[11px] font-bold uppercase tracking-widest text-primary/70 px-1">Compare</StyledText>
                        <StyledTouchableOpacity className="flex-row items-center justify-between p-3 bg-white dark:bg-primary/5 border border-primary/10 rounded-xl ring-1 ring-primary/30">
                            <StyledText className="text-sm font-mono truncate text-slate-700 dark:text-slate-300">feat/auth-v2</StyledText>
                            <MaterialIcons name="expand-more" size={16} color="rgba(19, 236, 19, 0.5)" />
                        </StyledTouchableOpacity>
                    </StyledView>
                </StyledView>

                <StyledView className="h-[1px] bg-primary/10 w-full" />

                {/* Title Input */}
                <StyledView className="space-y-2">
                    <StyledText className="text-[11px] font-bold uppercase tracking-widest text-primary/70 px-1">Title</StyledText>
                    <StyledTextInput
                        className="w-full bg-white dark:bg-primary/5 border border-primary/10 rounded-xl p-4 text-slate-900 dark:text-slate-100 font-medium"
                        placeholder="Enter descriptive title"
                        placeholderTextColor="#94a3b8"
                        value={title}
                        onChangeText={setTitle}
                    />
                </StyledView>

                {/* Description Input */}
                <StyledView className="space-y-2 pb-24">
                    <StyledText className="text-[11px] font-bold uppercase tracking-widest text-primary/70 px-1">Description</StyledText>
                    <StyledView className="relative">
                        <StyledTextInput
                            className="w-full bg-white dark:bg-primary/5 border border-primary/10 rounded-xl p-4 text-slate-900 dark:text-slate-100 text-sm leading-relaxed"
                            placeholder="What does this change do? Markdown is supported."
                            placeholderTextColor="#94a3b8"
                            multiline
                            numberOfLines={8}
                            textAlignVertical="top"
                            style={{ minHeight: 160 }}
                            value={description}
                            onChangeText={setDescription}
                        />
                        <StyledView className="absolute bottom-3 right-3 flex-row gap-2">
                            <StyledTouchableOpacity className="p-1.5 bg-primary/10 rounded">
                                <MaterialIcons name="image" size={14} color="#13ec13" />
                            </StyledTouchableOpacity>
                            <StyledTouchableOpacity className="p-1.5 bg-primary/10 rounded">
                                <MaterialIcons name="code" size={14} color="#13ec13" />
                            </StyledTouchableOpacity>
                        </StyledView>
                    </StyledView>
                </StyledView>
            </StyledScrollView>

            {/* Bottom Action Footer */}
            <StyledView className="absolute bottom-0 left-0 right-0 p-4 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-t border-primary/10">
                <StyledTouchableOpacity
                    className="w-full bg-primary py-4 rounded-xl flex-row items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-[0.98]"
                    onPress={() => router.back()}
                >
                    <MaterialIcons name="add-task" size={20} color="#102210" />
                    <StyledText className="text-background-dark font-bold text-base">Create Pull Request</StyledText>
                </StyledTouchableOpacity>
                <StyledText className="text-[10px] text-center text-slate-500 dark:text-primary/40 mt-3 flex-row items-center justify-center">
                    <MaterialIcons name="bolt" size={12} color="gray" /> Commit history will be squash-merged by default
                </StyledText>
            </StyledView>
        </StyledSafeAreaView>
    );
}
