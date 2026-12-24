import 'package:fancy_settings_tile/fancy_settings_tile.dart';
import 'package:flutter/material.dart';

class SettingsPage extends StatelessWidget {
  const SettingsPage({super.key});

  @override
  Widget build(BuildContext context) => Scaffold(
        appBar: AppBar(title: const Text('Settings')),
        // FancySettingsTile builds an InkWell and calls ScaffoldMessenger.of(context) on tap.
        body: FancySettingsTile(title: 'Notifications', onChanged: (_) {}),
      );
}
