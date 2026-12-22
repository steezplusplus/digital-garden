import { fireEvent, render, screen } from '@testing-library/react';

import { Jukebox } from './jukebox';

afterEach(() => jest.restoreAllMocks());

describe('<Jukebox />', () => {
  it('loads the song on click and plays or pauses it through the controls', () => {
    const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const pause = jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});

    render(<Jukebox />);

    const audio = screen.getByLabelText('Jukebox audio');
    expect(audio).not.toHaveAttribute('src');

    fireEvent.click(screen.getByRole('button', { name: 'Play the audio' }));

    expect(audio).toHaveAttribute('src', '/song.mp3');
    expect(play).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Pause the audio' })).toHaveAttribute(
      'aria-busy',
      'true'
    );

    fireEvent.playing(audio);
    expect(screen.getByRole('button', { name: 'Pause the audio' })).toHaveAttribute(
      'aria-busy',
      'false'
    );

    fireEvent.click(screen.getByRole('button', { name: 'Pause the audio' }));
    expect(pause).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Play the audio' })).toHaveAttribute(
      'aria-busy',
      'false'
    );
  });
});
