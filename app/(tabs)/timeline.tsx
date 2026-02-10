import { View, Text, ScrollView, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledScrollView = styled(ScrollView);
const StyledSafeAreaView = styled(SafeAreaView);

export default function TimelineScreen() {
    return (
        <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100">
            <StyledView className="flex-1 px-5 pb-24">
                {/* Header */}
                <StyledView className="flex-row items-center justify-between mb-6 pt-4">
                    <StyledView>
                        <StyledText className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Activity</StyledText>
                        <StyledText className="text-xs text-slate-500 dark:text-primary/60 font-medium uppercase">Streak In Progress</StyledText>
                    </StyledView>
                    <StyledView className="bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full flex-row items-center gap-2">
                        <StyledText className="text-primary text-sm font-bold">🔥 15 Days</StyledText>
                    </StyledView>
                </StyledView>

                {/* Filters */}
                <StyledScrollView horizontal={true} showsHorizontalScrollIndicator={false} className="flex-row gap-2 pb-4 mb-4" contentContainerStyle={{ paddingRight: 20 }}>
                    <StyledView className="bg-primary px-4 py-1.5 rounded-full">
                        <StyledText className="text-background-dark text-xs font-semibold">All Activity</StyledText>
                    </StyledView>
                    <StyledView className="bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
                        <StyledText className="text-slate-400 text-xs font-medium">Commits</StyledText>
                    </StyledView>
                    <StyledView className="bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full">
                        <StyledText className="text-slate-400 text-xs font-medium">Pull Requests</StyledText>
                    </StyledView>
                </StyledScrollView>

                <StyledScrollView className="space-y-4">
                    {/* Daily Goal */}
                    <StyledView className="bg-primary/5 border border-primary/10 rounded-xl p-4 mb-4 flex-row items-center justify-between">
                        <StyledView className="flex-row items-center gap-4">
                            <StyledView className="w-12 h-12 rounded-full border-2 border-primary border-t-transparent items-center justify-center">
                                <StyledText className="text-primary font-bold text-sm">82%</StyledText>
                            </StyledView>
                            <StyledView>
                                <StyledText className="text-sm font-bold text-slate-900 dark:text-slate-100">Daily Goal</StyledText>
                                <StyledText className="text-xs text-slate-500">3 commits to reach target</StyledText>
                            </StyledView>
                        </StyledView>
                        <MaterialIcons name="insights" size={24} color="#13ec13" />
                    </StyledView>

                    {/* Timeline Items */}

                    {/* Item 1 */}
                    <StyledView className="relative pl-8">
                        <StyledView className="absolute left-0 top-0 w-1 bg-gradient-to-b from-primary to-transparent h-full ml-3" />
                        <StyledView className="absolute left-0 top-0 w-8 h-8 rounded-full bg-primary items-center justify-center z-10 shadow-lg shadow-primary">
                            <MaterialIcons name="commit" size={18} color="#102210" />
                        </StyledView>
                        <StyledView className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-4 shadow-sm mb-4">
                            <StyledView className="flex-row justify-between items-start mb-1">
                                <StyledText className="text-[10px] font-bold text-primary tracking-widest uppercase">Commit</StyledText>
                                <StyledText className="text-[10px] text-slate-500">2h ago</StyledText>
                            </StyledView>
                            <StyledText className="text-sm font-semibold mb-1 text-slate-900 dark:text-slate-100">Refactor: Auth middleware logic</StyledText>
                            <StyledView className="flex-row items-center gap-2">
                                <MaterialIcons name="folder" size={14} color="#94a3b8" />
                                <StyledText className="text-xs text-slate-400 font-medium">acme-corp/api-gateway</StyledText>
                            </StyledView>
                            <StyledView className="mt-2 py-1 px-2 bg-primary/10 rounded self-start">
                                <StyledText className="text-[10px] font-mono text-primary">f4a2e81</StyledText>
                            </StyledView>
                        </StyledView>
                    </StyledView>

                    {/* Item 2 */}
                    <StyledView className="relative pl-8">
                        <StyledView className="absolute left-0 top-0 w-1 bg-slate-800 h-full ml-3" />
                        <StyledView className="absolute left-0 top-0 w-8 h-8 rounded-full bg-purple-500 items-center justify-center z-10">
                            <MaterialIcons name="call-merge" size={18} color="white" />
                        </StyledView>
                        <StyledView className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl p-4 shadow-sm mb-4">
                            <StyledView className="flex-row justify-between items-start mb-1">
                                <StyledText className="text-[10px] font-bold text-purple-400 tracking-widest uppercase">Merged PR</StyledText>
                                <StyledText className="text-[10px] text-slate-500">5h ago</StyledText>
                            </StyledView>
                            <StyledText className="text-sm font-semibold mb-1 text-slate-900 dark:text-slate-100">Add Dark Mode Support</StyledText>
                            <StyledView className="flex-row items-center gap-2">
                                <MaterialIcons name="folder" size={14} color="#94a3b8" />
                                <StyledText className="text-xs text-slate-400 font-medium">personal/portfolio-v3</StyledText>
                            </StyledView>
                            <StyledText className="mt-2 text-xs text-slate-400 italic">"Looks great! Ready for production deployment."</StyledText>
                        </StyledView>
                    </StyledView>
                </StyledScrollView>
            </StyledView>
        </StyledSafeAreaView>
    );
}
