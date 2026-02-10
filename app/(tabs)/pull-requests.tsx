import { View, Text, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { Link, useRouter } from 'expo-router';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

export default function PullRequestsScreen() {
    const router = useRouter();

    return (
        <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
            {/* Header */}
            <StyledView className="p-4 pt-2 mb-2">
                <StyledView className="flex-row justify-between items-center mb-4">
                    <StyledView className="flex-row items-center bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                        <MaterialIcons name="local-fire-department" size={14} color="#13ec13" />
                        <StyledText className="text-xs font-bold text-primary ml-1 uppercase">15 Day Streak</StyledText>
                    </StyledView>
                    <StyledView className="w-10 h-10 rounded-full bg-slate-800 border-2 border-primary/30" />
                </StyledView>
                <StyledText className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-4">Pull Requests</StyledText>

                {/* Search */}
                <StyledView className="relative">
                    <MaterialIcons name="search" size={20} color="#94a3b8" style={{ position: 'absolute', left: 12, top: 12, zIndex: 1 }} />
                    <StyledTextInput
                        className="w-full bg-slate-200/50 dark:bg-slate-800/50 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100"
                        placeholder="Search pull requests..."
                        placeholderTextColor="#94a3b8"
                    />
                </StyledView>
            </StyledView>

            <StyledScrollView className="px-4 pb-32 space-y-4">
                {/* PR Item: Open */}
                <StyledView className="bg-white dark:bg-emerald-950/20 border border-slate-200 dark:border-primary/10 rounded-xl p-4 shadow-sm">
                    <StyledView className="flex-row justify-between items-start mb-2">
                        <StyledView className="px-2 py-0.5 rounded bg-primary/20 border border-primary/30">
                            <StyledText className="text-[10px] font-bold text-primary uppercase">Open</StyledText>
                        </StyledView>
                        <StyledText className="text-[11px] text-slate-500 dark:text-slate-400">2h ago</StyledText>
                    </StyledView>
                    <StyledText className="text-base font-semibold mb-3 leading-snug text-slate-900 dark:text-slate-100">feat: Implement dark mode toggle with system preference</StyledText>
                    <StyledView className="flex-row items-center justify-between">
                        <StyledView className="flex-row items-center gap-2">
                            <StyledView className="w-5 h-5 rounded-full bg-slate-700" />
                            <StyledText className="text-xs text-slate-600 dark:text-slate-400 font-medium">alex_dev</StyledText>
                        </StyledView>
                        <StyledView className="flex-row items-center bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded gap-1.5">
                            <StyledText className="text-xs font-mono text-slate-500">main</StyledText>
                            <MaterialIcons name="west" size={12} color="#94a3b8" />
                            <StyledText className="text-xs font-mono text-primary/80">feature/ui-dark</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledView>

                {/* PR Item: Draft */}
                <StyledView className="bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm opacity-80">
                    <StyledView className="flex-row justify-between items-start mb-2">
                        <StyledView className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700">
                            <StyledText className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase">Draft</StyledText>
                        </StyledView>
                        <StyledText className="text-[11px] text-slate-500 dark:text-slate-400">5h ago</StyledText>
                    </StyledView>
                    <StyledText className="text-base font-semibold mb-3 leading-snug text-slate-900 dark:text-slate-100">refactor: optimize database query caching layer</StyledText>
                </StyledView>
            </StyledScrollView>

            {/* FAB */}
            <StyledTouchableOpacity
                className="absolute bottom-8 right-6 w-14 h-14 bg-primary rounded-full shadow-lg shadow-primary/30 items-center justify-center z-50"
                onPress={() => router.push('/new-pr')}
            >
                <MaterialIcons name="add" size={30} color="black" />
            </StyledTouchableOpacity>
        </StyledSafeAreaView>
    );
}
