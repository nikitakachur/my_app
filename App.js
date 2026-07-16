import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, KeyboardAvoidingView, Platform, Keyboard, TouchableWithoutFeedback } from 'react-native';
import { useState } from 'react';

const habits = [
  { id: 1, label: 'smoking' },
  { id: 2, label: 'alcohol' },
  { id: 3, label: 'fast food' },
  { id: 4, label: 'social media' },
  { id: 5, label: 'coffee' },
  { id: 6, label: 'gambling' },
  { id: 7, label: 'impulse shopping' },
  { id: 8, label: 'something else' },
];

const quickAmounts = ['$1', '$5', '$10', '$20', '$50'];

function Screen1({ onNext }) {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Text style={styles.eyebrow}>everyone says it.</Text>
        <Text style={styles.headline}>
          "if i got a dollar every time i did this…{'\n'}i'd be a millionaire."
        </Text>
        <Text style={styles.subtext}>
          now you can.{'\n'}every time you give in — you invest.
        </Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>show me how much →</Text>
      </TouchableOpacity>
    </View>
  );
}

function Screen2({ onNext, onBack }) {
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>← back</Text>
      </TouchableOpacity>
      <View style={styles.topSection}>
        <Text style={styles.eyebrow}>step 1 of 4</Text>
        <Text style={styles.headline}>what's your vice?</Text>
        <Text style={styles.subtext}>pick the habit you want to turn into wealth.</Text>
      </View>

      <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {habits.map((habit) => (
            <TouchableOpacity
              key={habit.id}
              style={[styles.habitCard, selected === habit.id && styles.habitCardSelected]}
              onPress={() => setSelected(habit.id)}
            >
              <Text style={[styles.habitLabel, selected === habit.id && styles.habitLabelSelected]}>
                {habit.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={[styles.button, !selected && styles.buttonDisabled]}
        onPress={() => selected && onNext()}
      >
        <Text style={styles.buttonText}>continue →</Text>
      </TouchableOpacity>
    </View>
  );
}

function Screen3({ onNext, onBack, onAmountSet }) {
  const [amount, setAmount] = useState('');
  const [selectedQuick, setSelectedQuick] = useState(null);

  const handleQuickSelect = (val) => {
    const num = val.replace('$', '');
    setAmount(num);
    setSelectedQuick(val);
  };

  const handleCustomInput = (val) => {
    setAmount(val);
    setSelectedQuick(null);
  };

  const isValid = amount.length > 0 && parseFloat(amount) > 0;

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <StatusBar style="light" />
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>← back</Text>
        </TouchableOpacity>
        <View style={styles.topSection}>
          <Text style={styles.eyebrow}>step 2 of 4</Text>
          <Text style={styles.headline}>how much do you want to invest each time?</Text>
          <Text style={styles.subtext}>you decide. no pressure.</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.inputRow}>
            <Text style={styles.dollarSign}>$</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={handleCustomInput}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor="#444"
            />
          </View>

          <View style={styles.quickRow}>
            {quickAmounts.map((val) => (
              <TouchableOpacity
                key={val}
                style={[styles.quickChip, selectedQuick === val && styles.quickChipSelected]}
                onPress={() => handleQuickSelect(val)}
              >
                <Text style={[styles.quickChipText, selectedQuick === val && styles.quickChipTextSelected]}>
                  {val}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={[styles.button, !isValid && styles.buttonDisabled]}
          onPress={() => {
            if (isValid) {
              onAmountSet(parseFloat(amount));
              onNext();
            }
          }}
        >
          <Text style={styles.buttonText}>continue →</Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

function Screen4({ onNext, onBack, amount }) {
  const perSlip = amount || 10;
  const daily = perSlip;
  const monthly = (perSlip * 30).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const yearly = (perSlip * 365).toLocaleString('en-US', { maximumFractionDigits: 0 });
  const fiveYears = (perSlip * 365 * 5).toLocaleString('en-US', { maximumFractionDigits: 0 });

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>← back</Text>
      </TouchableOpacity>
      <View style={styles.topSection}>
        <Text style={styles.eyebrow}>step 3 of 4</Text>
        <Text style={styles.headline}>here's what your slips could become.</Text>
        <Text style={styles.subtext}>investing ${perSlip} every time you give in.</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.calcCard}>
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>per slip</Text>
            <Text style={styles.calcValue}>${perSlip}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>in 30 days</Text>
            <Text style={styles.calcValue}>${monthly}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>in 1 year</Text>
            <Text style={[styles.calcValue, styles.calcValueAccent]}>${yearly}</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.calcRow}>
            <Text style={styles.calcLabel}>in 5 years</Text>
            <Text style={[styles.calcValue, styles.calcValueBig]}>${fiveYears}</Text>
          </View>
        </View>

        <Text style={styles.disclaimer}>
          based on daily slips. actual returns may vary with market growth.
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={onNext}>
        <Text style={styles.buttonText}>i want this →</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  const [screen, setScreen] = useState(1);
  const [amount, setAmount] = useState(10);

  return (
    <>
      {screen === 1 && <Screen1 onNext={() => setScreen(2)} />}
      {screen === 2 && <Screen2 onNext={() => setScreen(3)} onBack={() => setScreen(1)} />}
      {screen === 3 && (
        <Screen3
          onNext={() => setScreen(4)}
          onBack={() => setScreen(2)}
          onAmountSet={(val) => setAmount(val)}
        />
      )}
      {screen === 4 && <Screen4 onNext={() => setScreen(5)} onBack={() => setScreen(3)} amount={amount} />}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    paddingHorizontal: 28,
    paddingTop: 70,
    paddingBottom: 60,
    justifyContent: 'space-between',
  },
  topSection: {
    gap: 12,
    marginBottom: 32,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 24,
  },
  scroll: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    paddingBottom: 24,
  },
  habitCard: {
    width: '47%',
    height: 70,
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  habitCardSelected: {
    borderColor: '#ffffff',
    backgroundColor: '#222222',
  },
  habitLabel: {
    color: '#888',
    fontSize: 15,
    fontWeight: '600',
  },
  habitLabelSelected: {
    color: '#ffffff',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#333',
    paddingBottom: 8,
  },
  dollarSign: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '800',
    marginRight: 8,
  },
  amountInput: {
    color: '#ffffff',
    fontSize: 48,
    fontWeight: '800',
    flex: 1,
  },
  quickRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  quickChip: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
    backgroundColor: '#1a1a1a',
    borderWidth: 1,
    borderColor: '#333',
  },
  quickChipSelected: {
    backgroundColor: '#ffffff',
    borderColor: '#ffffff',
  },
  quickChipText: {
    color: '#888',
    fontSize: 15,
    fontWeight: '600',
  },
  quickChipTextSelected: {
    color: '#0a0a0a',
  },
  calcCard: {
    backgroundColor: '#1a1a1a',
    borderRadius: 20,
    padding: 24,
    gap: 4,
  },
  calcRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  calcLabel: {
    color: '#888',
    fontSize: 16,
    fontWeight: '500',
  },
  calcValue: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  calcValueAccent: {
    color: '#4ade80',
    fontSize: 22,
  },
  calcValueBig: {
    color: '#4ade80',
    fontSize: 28,
    fontWeight: '800',
  },
  divider: {
    height: 1,
    backgroundColor: '#2a2a2a',
  },
  disclaimer: {
    color: '#555',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    color: '#888',
    fontSize: 16,
    fontWeight: '500',
  },
  eyebrow: {
    color: '#888',
    fontSize: 13,
    fontWeight: '500',
  },
  headline: {
    color: '#ffffff',
    fontSize: 32,
    fontWeight: '800',
    lineHeight: 42,
  },
  subtext: {
    color: '#aaaaaa',
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '400',
  },
  button: {
    backgroundColor: '#ffffff',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    backgroundColor: '#333',
  },
  buttonText: {
    color: '#0a0a0a',
    fontSize: 17,
    fontWeight: '700',
  },
});
