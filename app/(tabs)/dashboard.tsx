import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { styled } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledImage = styled(Image);
const StyledScrollView = styled(ScrollView);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

export default function DashboardScreen() {
    return (
        <StyledSafeAreaView className="flex-1 bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
            <StyledScrollView className="flex-1 space-y-6 pb-24 relative overflow-hidden">
                {/* Header */}
                <StyledView className="flex-row items-center justify-between p-6 sticky top-0 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md z-30">
                    <StyledView className="flex-row items-center gap-3">
                        <StyledView className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
                            <StyledImage
                                source={{ uri: "https://lh3.googleusercontent.com/aida-public/AB6AXuC1yL9d5ATt5-ektmJ92tGphv47ZN27kwMu1npj83bTAOzxms4j03ECEn8uL44d8oHf_0Dh3mSRne2tYju1a127BRZTDd6PcX2f21KIn2JF-gk3Tzb99UyHMkDn7NO54tMwWjzzuQ-Oz6T4HM30zpiPmqI-cPASGdJQqg6BV_LIBbQ5rS343Ord5vPObDXOgBoQRFMHTAwsKurASXf4pZpdNPJRqauTcXSmKevLCxDnUzZjsQpiRf6oL84j0YKMvAxTs4LIORX9FNk" }}
                                className="w-full h-full object-cover"
                            />
                        </StyledView>
                        <StyledView>
                            <StyledText className="text-xs text-slate-500 dark:text-slate-400">Good morning,</StyledText>
                            <StyledText className="font-bold text-lg leading-none text-slate-900 dark:text-slate-100">Alex Rivera</StyledText>
                        </StyledView>
                    </StyledView>
                    <StyledTouchableOpacity className="relative p-2 rounded-full bg-slate-200 dark:bg-slate-800">
                        <MaterialIcons name="notifications" size={24} color="#64748b" />
                        <StyledView className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></StyledView>
                    </StyledTouchableOpacity>
                </StyledView>

                {/* content main */}
                <StyledView className="px-5 space-y-6">
                    {/* Streak Hero Card */}
                    <StyledView className="relative overflow-hidden rounded-xl p-6 bg-slate-900 border border-primary/20 shadow-xl shadow-primary/5">
                        <LinearGradient
                            colors={['rgba(19, 236, 19, 0.3)', '#102210', '#000000']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderRadius: 12 }}
                        />
                        <StyledView className="relative z-10 flex-row justify-between items-start">
                            <StyledView>
                                <StyledView className="flex-row items-center gap-2 mb-1">
                                    <MaterialIcons name="local-fire-department" size={32} color="#13ec13" />
                                    <StyledText className="text-4xl font-black text-white tracking-tight">15</StyledText>
                                </StyledView>
                                <StyledText className="text-primary font-semibold text-sm uppercase tracking-wider">Days Streak</StyledText>
                            </StyledView>
                            <StyledView className="items-end">
                                <StyledText className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Ends In</StyledText>
                                <StyledText className="text-xl font-mono font-bold text-white">04:22:59</StyledText>
                            </StyledView>
                        </StyledView>

                        {/* Streak Status Message */}
                        <StyledView className="mt-6 flex-row items-center justify-between bg-black/40 p-3 rounded-lg border border-white/5">
                            <StyledView className="flex-row items-center gap-2">
                                <StyledView className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></StyledView>
                                <StyledText className="text-xs text-slate-300">Today's commit missing</StyledText>
                            </StyledView>
                            <StyledTouchableOpacity className="px-3 py-1 bg-primary rounded-full">
                                <StyledText className="text-black text-xs font-bold">COMMIT NOW</StyledText>
                            </StyledTouchableOpacity>
                        </StyledView>

                        {/* Abstract background pattern */}
                        <StyledView className="absolute -right-8 -bottom-8 opacity-20 pointer-events-none">
                            <MaterialIcons name="code" size={160} color="#13ec13" />
                        </StyledView>
                    </StyledView>

                    {/* Heat Map Section (Simulated) */}
                    <StyledView className="space-y-3">
                        <StyledView className="flex-row items-center justify-between">
                            <StyledText className="text-sm font-bold text-slate-400 uppercase tracking-widest">Commit History</StyledText>
                            <StyledText className="text-[10px] text-primary bg-primary/10 px-2 py-0.5 rounded-full">+42% vs last month</StyledText>
                        </StyledView>
                        <StyledView className="bg-slate-100 dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex-row flex-wrap gap-1">
                            {/* Row 1 simulation */}
                            {[...Array(20)].map((_, i) => (
                                <StyledView
                                    key={i}
                                    className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-primary' : 'bg-primary/20'}`}
                                    style={{ opacity: Math.random() }}
                                />
                            ))}
                        </StyledView>
                    </StyledView>

                    {/* Productivity Stats Grid */}
                    <StyledView className="flex-row gap-4">
                        <StyledView className="bg-slate-100 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex-1">
                            <MaterialIcons name="call-merge" size={24} color="#60a5fa" />
                            <StyledText className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2">12</StyledText>
                            <StyledText className="text-xs text-slate-500 font-medium">Open PRs</StyledText>
                        </StyledView>
                        <StyledView className="bg-slate-100 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex-1">
                            <MaterialIcons name="done-all" size={24} color="#13ec13" />
                            <StyledText className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-2">84</StyledText>
                            <StyledText className="text-xs text-slate-500 font-medium">Commits this week</StyledText>
                        </StyledView>
                    </StyledView>

                    <StyledView className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex-row items-start gap-4">
                        <StyledView className="p-2 bg-primary/20 rounded-lg">
                            <MaterialIcons name="lightbulb" size={16} color="#13ec13" />
                        </StyledView>
                        <StyledView className="flex-1">
                            <StyledText className="text-xs font-bold text-primary uppercase mb-1">Developer Tip</StyledText>
                            <StyledText className="text-[11px] text-slate-400 leading-relaxed italic">
                                "Small, atomic commits are better for your team (and your streak) than one giant end-of-day push."
                            </StyledText>
                        </StyledView>
                    </StyledView>

                </StyledView>
            </StyledScrollView>
        </StyledSafeAreaView>
    );
}
